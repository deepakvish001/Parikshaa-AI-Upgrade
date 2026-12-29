import sys
import json

AGAIN = {0, 429, 500, 502, 503, 504}


class Courier:
    """The courier's side: it answers from a list and keeps the clock."""

    def __init__(self, replies):
        self.replies, self.clock, self.tries, self.waits = replies, 0, 0, []

    def send(self):
        r = self.replies[min(self.tries, len(self.replies) - 1)]
        self.tries += 1
        if self.tries > 20000:
            sys.exit("more than 20000 calls: does your loop end?")
        self.clock += r["takes"]
        return {k: v for k, v in r.items() if k != "takes"}

    def now(self):
        return self.clock

    def sleep(self, s):
        self.clock += s
        self.waits.append(s)


def book_pickup(client, budget, base, cap):
    k = 0
    while True:
        answer = client.send()
        if answer["status"] not in AGAIN:
            return answer["status"]
        k += 1
        wait = answer.get("retry_after")
        if wait is None:
            wait = base * 2 ** (k - 1)
        wait = min(cap, wait)
        if client.now() + wait > budget:
            return answer["status"]
        client.sleep(wait)


def main():
    for _ in range(int(input())):
        case = json.loads(input())
        client = Courier(case["replies"])
        status = book_pickup(client, case["budget"], case["base"], case["cap"])
        print(json.dumps({"status": status, "tries": client.tries, "waits": client.waits}, sort_keys=True))


main()
