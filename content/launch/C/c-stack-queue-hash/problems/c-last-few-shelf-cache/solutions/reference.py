import sys
from collections import OrderedDict


def main():
    it = iter(map(int, sys.stdin.read().split()))
    cap, q = next(it), next(it)
    # first key is the back of the shelf, last key is the front
    shelf = OrderedDict()
    out = []
    for _ in range(q):
        kind, x = next(it), next(it)
        if kind == 1:
            if x in shelf:
                shelf.move_to_end(x)
                out.append("-1")
                continue
            gone = 0
            if len(shelf) == cap:
                gone = shelf.popitem(last=False)[0]
            shelf[x] = True
            out.append(str(gone))
        elif x in shelf:
            if kind == 2:
                shelf.move_to_end(x, last=False)
            else:
                del shelf[x]
    out.append(" ".join(map(str, reversed(shelf))) if shelf else "empty")
    print("\n".join(out))


main()
