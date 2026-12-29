import sys
import json
from collections import deque


class Line:
    def __init__(self, limit, kept, late, patience):
        self.limit, self.kept, self.late, self.patience = limit, kept, late, patience
        self.callers, self.notices = deque(), deque()
        self.minute, self.free, self.added = None, 0, 0

    def add(self, job, now):
        self.added += 1
        if job["kind"] == "caller":
            self.callers.append((now, self.added, job["id"]))
        else:
            self.notices.append((now + self.patience, self.added, job["id"]))

    def send(self, now):
        if now // 60 != self.minute:
            self.minute, self.free = now // 60, self.limit
            self.quota = self.limit - self.kept
        if now % 60 >= 60 - self.late:
            self.quota = self.limit
        kept = 0 if now % 60 >= 60 - self.late else self.kept
        out = []
        while self.free > 0:
            moved = bool(self.notices) and self.notices[0][0] <= now
            if self.callers and not (moved and self.notices[0] < self.callers[0]):
                line = self.callers
            elif moved or (self.notices and self.quota > 0):
                line = self.notices
                self.quota -= 1
            else:
                break
            out.append(line.popleft()[2])
            self.free -= 1
        return out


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
