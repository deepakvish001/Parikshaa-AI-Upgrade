import sys
from collections import OrderedDict


def main():
    data = sys.stdin.read().split("\n")
    q = int(data[0])
    caps = list(map(int, data[1].split()))
    shelves = [OrderedDict(), OrderedDict()]
    used = [0, 0]
    out = []
    for line in data[2:2 + q]:
        p = line.split()
        op, s, name = p[0], int(p[1]) - 1, p[2]
        shelf = shelves[s]
        if op != "put":
            if name in shelf:
                out.append(str(shelf[name][0]))
                if op == "get":
                    shelf.move_to_end(name)
            else:
                out.append("-1")
            continue
        value, size = int(p[3]), int(p[4])
        if name in shelf:
            used[s] -= shelf.pop(name)[1]
        gone = []
        if size <= caps[s]:
            while caps[s] - used[s] < size:
                old, (_, freed) = shelf.popitem(last=False)
                used[s] -= freed
                gone.append(old)
            shelf[name] = (value, size)
            used[s] += size
        out.append(" ".join(gone) or "-")
    print("\n".join(out))


main()
