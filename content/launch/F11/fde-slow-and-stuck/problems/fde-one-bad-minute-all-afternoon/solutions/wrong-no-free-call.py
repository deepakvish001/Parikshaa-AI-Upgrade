import sys
import json
from collections import deque


class ProofDesk:
    def __init__(self, price, full, tries):
        self.price, self.full, self.tries = price, full, tries
        self.coins, self.waiting, self.calls, self.given_up = full, deque(), {}, []

    def turn(self, new, answered, failed):
        self.coins = min(self.full, self.coins + len(answered))
        for card in failed:
            if self.calls[card] >= self.tries:
                self.given_up.append(card)
            else:
                self.waiting.append(card)
        out = list(new)
        while self.waiting and self.coins >= self.price:
            self.coins -= self.price
            out.append(self.waiting.popleft())
        if self.waiting and not out and self.coins >= self.price:
            out.append(self.waiting.popleft())
        for card in out:
            self.calls[card] = self.calls.get(card, 0) + 1
        return out


def afternoon(case):
    """The proof server and the clock."""
    desk = ProofDesk(case["price"], case["full"], case["tries"])
    log, answered, failed, done, seen, now = [], [], [], 0, 0, 0
    while True:
        come = case["new"][now] if now < len(case["new"]) else 0
        new = list(range(seen + 1, seen + come + 1))
        seen += come
        out = list(desk.turn(list(new), list(answered), list(failed)))
        if now >= len(case["new"]) and not out:
            break
        down = any(a <= now <= b for a, b in case["down"])
        well = not down and len(out) <= case["room"]
        answered, failed = (out, []) if well else ([], out)
        done += len(answered)
        log.append(len(out))
        now += 1
        if now > 20000:
            sys.exit("more than 20000 seconds: do the calls ever stop?")
    return {"calls": log, "answered": done, "given_up": list(desk.given_up)}


def main():
    for _ in range(int(input())):
        print(json.dumps(afternoon(json.loads(input())), sort_keys=True))


main()
