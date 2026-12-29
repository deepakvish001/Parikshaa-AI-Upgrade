import heapq
import json


class Openings:
    def __init__(self, keep):
        self.keep = keep
        self.seen = {}  # id -> made
        self.by_age = []

    def take(self, at, made, id):
        while self.by_age and self.by_age[0][0] <= at - self.keep:
            del self.seen[heapq.heappop(self.by_age)[1]]
        if made <= at - self.keep:
            return "old"
        if id in self.seen:
            return "repeat"
        self.seen[id] = made
        heapq.heappush(self.by_age, (made, id))
        return "counted"


def main():
    for _ in range(int(input())):
        case = json.loads(input())
        counter = Openings(case["keep"])
        words, held = [], []
        for at, made, name in case["messages"]:
            words.append(counter.take(at, made, name))
            held.append(len(counter.seen))
        print(json.dumps({"words": words, "held": held}, sort_keys=True))


main()
