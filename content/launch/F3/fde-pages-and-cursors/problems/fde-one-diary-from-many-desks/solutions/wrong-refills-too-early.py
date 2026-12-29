import sys
import heapq
import json
from collections import deque
from datetime import datetime


class Desk:
    """One desk's side: its moves in pages, in the order in which they happened."""

    def __init__(self, name, pages):
        self.name, self.pages, self.asked = name, pages, 0

    def page(self, cursor):
        self.asked += 1
        if self.asked > 2000:
            sys.exit("more than 2000 pages asked from %s: does your loop end?" % self.name)
        at = 0 if cursor is None else int(cursor[1:])
        return {"moves": self.pages[at], "next": "m%d" % (at + 1) if at + 1 < len(self.pages) else None}


def first_moves(desks, need):
    held = [deque() for _ in desks]
    cursor = [None] * len(desks)
    ended = [False] * len(desks)
    diary, heap, look = [], [], range(len(desks))
    while len(diary) < need:
        for d in look:
            while not held[d] and not ended[d]:
                answer = desks[d].page(cursor[d])
                held[d].extend(answer["moves"])
                cursor[d] = answer["next"]
                ended[d] = cursor[d] is None
            if held[d]:
                at = datetime.fromisoformat(held[d][0]["at"].replace("Z", "+00:00"))
                heapq.heappush(heap, (at, d))
        if not heap:
            break
        d = heapq.heappop(heap)[1]
        diary.append([desks[d].name, held[d].popleft()["object"]])
        look = [d]
        while not held[d] and not ended[d]:
            answer = desks[d].page(cursor[d])
            held[d].extend(answer["moves"])
            cursor[d] = answer["next"]
            ended[d] = cursor[d] is None
    return diary


def main():
    for _ in range(int(input())):
        case = json.loads(input())
        desks = [Desk(desk["name"], desk["pages"]) for desk in case["desks"]]
        diary = first_moves(desks, case["need"])
        print(json.dumps({"diary": diary, "pages": [desk.asked for desk in desks]}, sort_keys=True))


main()
