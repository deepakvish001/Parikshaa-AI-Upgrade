import sys


def main():
    it = iter(map(int, sys.stdin.read().split()))
    k, q = next(it), next(it)
    bags = [None] * k
    out = []

    def show(b):
        if b is None:
            return "0 -1 -1"
        n, s, changed = b
        return f"{n} {changed.get(0, s)} {changed.get(n - 1, s + n - 1)}"

    def held():
        return sum(b is not None for b in bags)

    for _ in range(q):
        kind, i = next(it), next(it) - 1
        if kind == 1:
            n, s = next(it), next(it)
            bags[i] = (n, s, {})
            out.append(f"{show(bags[i])} {held()}")
        elif kind == 2:
            j = next(it) - 1
            b = bags[j]
            bags[i] = None if b is None else (b[0], b[1], dict(b[2]))
            out.append(f"{show(bags[i])} {show(bags[j])} {held()}")
        elif kind == 3:
            j = next(it) - 1
            if i != j:
                bags[i] = bags[j]
                bags[j] = None
            out.append(f"{show(bags[i])} {show(bags[j])} {held()}")
        elif kind == 4:
            van = bags[i]
            bags[i] = None
            out.append(f"{show(van)} {show(None)} {held() + (van is not None)}")
        else:
            p, v = next(it), next(it)
            if bags[i] is not None and p < bags[i][0]:
                bags[i][2][p] = v
    out.append("left 0")
    print("\n".join(out))


main()
