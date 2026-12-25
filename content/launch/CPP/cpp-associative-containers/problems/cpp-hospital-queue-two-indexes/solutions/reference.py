import sys
from bisect import bisect_left, insort


def main():
    lines = sys.stdin.read().split("\n")
    line = []
    waiting = {}
    clock = 0
    out = []
    for i in range(1, int(lines[0]) + 1):
        w = lines[i].split()
        kind = w[0]
        if kind == "2":
            if line:
                first = line.pop(0)
                del waiting[first[2]]
                out.append(str(first[2]))
            else:
                out.append("-1")
            continue
        if kind == "5":
            out.append(str(line[-1][2]) if line else "-1")
            continue
        pid = int(w[1])
        if kind == "1":
            if pid in waiting:
                out.append("no")
                continue
            clock += 1
            record = (-int(w[2]), clock, pid)
        else:
            if pid not in waiting:
                out.append("no")
                continue
            old = waiting.pop(pid)
            line.pop(bisect_left(line, old))
            record = (-int(w[2]), old[1], pid) if kind == "3" else None
        if record:
            waiting[pid] = record
            insort(line, record)
        out.append("yes")
    print("\n".join(out))


main()
