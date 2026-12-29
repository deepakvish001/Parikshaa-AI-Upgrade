import sys
import json
from collections import deque


class Line:
    # TODO: two lines, a limit for the minute, and places kept for callers
    def __init__(self, limit, kept, late, patience):
        pass
    def add(self, job, now):
        pass
    def send(self, now):
        return []


def main():
    for _ in range(int(input())):
        case = json.loads(input())
        line = Line(case["limit"], case["kept"], case["late"], case["patience"])
        jobs, out, now, i = case["jobs"], [], 0, 0
        while len(out) < len(jobs):
            if now > 9000:
                sys.exit("after 9000 seconds %d of %d texts are out" % (len(out), len(jobs)))
            while i < len(jobs) and jobs[i]["at"] == now:
                line.add({"id": jobs[i]["id"], "kind": jobs[i]["kind"]}, now)
                i += 1
            out += [[now, x] for x in line.send(now)]
            now += 1
        print(json.dumps(out))


main()
