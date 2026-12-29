import sys
import json


class PowerCut(BaseException):
    pass


class Agent:
    """The model: plans one night for each call."""

    def __init__(self, towns, cuts):
        self.towns, self.cuts, self.asked, self.last = towns, cuts, [], 0

    def cut(self, when):
        for c in self.cuts:
            if c["night"] == self.last and c["when"] == when:
                self.cuts.remove(c)
                return c
        return None

    def next_night(self, nights):
        k = len(nights) + 1
        if k > len(self.towns):
            return None
        self.last = k
        self.asked.append(k)
        if len(self.asked) > 2000:
            sys.exit("more than 2000 nights asked for: does your loop end?")
        if self.cut("thinking"):
            raise PowerCut
        return {"night": k, "town": self.towns[k - 1], "from": nights[-1]["town"] if nights else "home"}


class Disk:
    """The files that stay when the power goes."""

    def __init__(self, agent):
        self.agent, self.files = agent, {}

    def read(self, name):
        return self.files.get(name)

    def write(self, name, text):
        cut = self.agent.cut("writing")
        if cut:
            self.files[name] = text[: len(text) * cut["kept"] // 100]
            raise PowerCut
        self.files[name] = text

    def rename(self, old, new):
        self.files[new] = self.files.pop(old)


def plan_nights(agent, disk):
    saved = disk.read("plan")
    fresh = disk.read("plan.new")
    try:
        nights = json.loads(saved if fresh is None else fresh)
    except (TypeError, ValueError):
        nights = []
    while True:
        night = agent.next_night(nights)
        if night is None:
            return nights
        nights.append(night)
        disk.write("plan.new", json.dumps(nights))
        disk.rename("plan.new", "plan")


def main():
    for _ in range(int(input())):
        case = json.loads(input())
        agent = Agent(case["towns"], list(case["cuts"]))
        disk, starts = Disk(agent), 0
        while True:
            starts += 1
            try:
                nights = plan_nights(agent, disk)
                break
            except PowerCut:
                agent.last = 0
        print(json.dumps({"nights": nights, "asked": agent.asked, "starts": starts}, sort_keys=True))


main()
