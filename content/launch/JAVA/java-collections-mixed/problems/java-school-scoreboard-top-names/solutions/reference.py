import sys
from bisect import bisect_left, insort


def main():
    lines = sys.stdin.read().split("\n")
    scores, rank, last, out = {}, [], [], []
    for line in lines[1:int(lines[0]) + 1]:
        p = line.split()
        op = p[0]
        if op in ("add", "drop"):
            name = p[1]
            old = scores.pop(name, None)
            if old is not None:
                del rank[bisect_left(rank, (-old, name))]
            if op == "add":
                new = (old or 0) + int(p[2])
                scores[name] = new
                insort(rank, (-new, name))
        elif op == "score":
            out.append(str(scores.get(p[1], "-")))
        else:
            if op == "top":
                last = [name for _, name in rank[:int(p[1])]]
            out.append(" ".join(last) or "-")
    print("\n".join(out))


main()
