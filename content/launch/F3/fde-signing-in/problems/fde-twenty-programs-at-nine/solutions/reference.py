import sys
import asyncio
import json
from heapq import heappop, heappush


class SignInFailed(Exception):
    pass


class World:
    """The clock, the ledger service and its sign-in."""

    def __init__(self, case):
        self.now, self.good, self.count, self.signins = 0, "t0", 0, case["signins"]
        self.events = [(x, 0, k, None) for k, x in enumerate(case["drops"])]
        self.events.sort()

    async def until(self, time, rank, i):
        bell = asyncio.Event()
        heappush(self.events, (time, rank, i, bell))
        await bell.wait()

    async def new_token(self):
        self.count += 1
        if self.count > 5000:
            sys.exit("more than 5000 sign-ins: does your loop end?")
        i, s = self.count, self.signins[min(self.count, len(self.signins)) - 1]
        await self.until(self.now + s["takes"], 1, i)
        if not s["ok"]:
            raise SignInFailed()
        self.good = "t%d" % i
        return self.good

    async def read_ledger(self, token, takes, i):
        good = token is not None and token == self.good
        await self.until(self.now + takes, 2, i)
        return 200 if good else 401


class TokenDesk:
    def __init__(self, signin, token):
        self.signin = signin
        self.token = token
        self.running = None

    async def get(self, refused=None):
        if self.running is None:
            if self.token is not None and self.token != refused:
                return self.token
            self.token = None
            self.running = asyncio.ensure_future(self._renew())
        return await self.running

    async def _renew(self):
        try:
            self.token = await self.signin.new_token()
            return self.token
        finally:
            self.running = None


async def program(world, desk, i, plan, out):
    await world.until(plan["at"], 2, i)
    try:
        token = await desk.get()
        status = await world.read_ledger(token, plan["takes"], i)
        if status == 401:
            token = await desk.get(refused=token)
            status = await world.read_ledger(token, plan["takes"], i)
    except SignInFailed:
        status = 0
    out[i] = [status, world.now]


async def settle():
    loop = asyncio.get_running_loop()
    await asyncio.sleep(0)
    while loop._ready:
        await asyncio.sleep(0)


async def morning(case):
    world, out = World(case), [None] * len(case["programs"])
    desk = TokenDesk(world, "t0")
    jobs = [asyncio.ensure_future(program(world, desk, i, p, out)) for i, p in enumerate(case["programs"])]
    await settle()
    while world.events:
        world.now, _, _, bell = heappop(world.events)
        if bell is None:
            world.good = None
        else:
            bell.set()
            await settle()
    for job in jobs:
        if not job.done():
            sys.exit("a program waits for ever")
        job.result()
    print(json.dumps({"signins": world.count, "programs": out}, sort_keys=True))


async def main():
    for _ in range(int(input())):
        await morning(json.loads(input()))


asyncio.run(main())
