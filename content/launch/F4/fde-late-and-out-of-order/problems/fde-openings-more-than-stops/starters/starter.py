import heapq
import json


class Openings:
    def __init__(self, keep):
        self.keep = keep
        self.seen = {}  # id -> made

    def take(self, at, made, id):
        # TODO: "old", "repeat" or "counted", and forget what is not needed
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
