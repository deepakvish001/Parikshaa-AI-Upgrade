import sys
import json


class Service:
    """The text service: it knows the wrong numbers, counts the calls and remembers who got a text."""

    def __init__(self, numbers, wrong, size):
        self.size, self.wrong, self.calls = size, set(wrong), 0
        self.got = {x: 0 for x in numbers}
        k = 0
        while 2 ** k < size:
            k += 1
        self.allowed = (len(numbers) + size - 1) // size + 2 * len(wrong) * k

    def send(self, batch):
        if not 1 <= len(batch) <= self.size:
            sys.exit("a call carries 1 to %d numbers, not %d" % (self.size, len(batch)))
        self.calls += 1
        if self.calls > self.allowed:
            sys.exit("too many calls: only %d are allowed for this list" % self.allowed)
        if any(x in self.wrong for x in batch):
            return 422
        for x in batch:
            self.got[x] += 1
        return 200


def deliver(client, numbers, size):
    wrong = []
    waiting = [numbers[i:i + size] for i in range(0, len(numbers), size)]
    while waiting:
        batch = waiting.pop()
        if client.send(batch) == 200:
            continue
        if len(batch) == 1:
            wrong += batch
        else:
            while len(batch) > 1:
                half = len(batch) // 2
                left, right = batch[:half], batch[half:]
                if client.send(left) == 422:
                    client.send(right)
                    batch = left
                else:
                    batch = right
            wrong += batch
    return wrong


def main():
    for _ in range(int(input())):
        case = json.loads(input())
        client = Service(case["numbers"], case["wrong"], case["size"])
        wrong = deliver(client, list(case["numbers"]), case["size"])
        right = [n for x, n in client.got.items() if x not in client.wrong]
        print(json.dumps({"wrong": sorted(wrong), "told": right.count(1), "told_again": sum(1 for n in right if n > 1), "not_told": right.count(0)}, sort_keys=True))


main()
