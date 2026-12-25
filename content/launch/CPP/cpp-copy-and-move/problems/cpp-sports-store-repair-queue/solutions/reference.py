import sys


def main():
    it = iter(map(int, sys.stdin.read().split()))
    q = next(it)
    queues = [[], []]
    heads = [0, 0]
    caps = [0, 0]
    armed = 0
    out = []
    for _ in range(q):
        kind = next(it)
        if kind == 5:
            armed = next(it)
            continue
        t = next(it)
        a, h = queues[t], heads[t]
        size = len(a) - h
        if kind == 4:
            if size:
                out.append(f"{a[h]} 1")
                heads[t] += 1
            else:
                out.append("empty")
            continue
        if kind == 3:
            if not size:
                out.append("empty")
                continue
            item = a[h]
        else:
            item = next(it)
        grows = size == caps[t]
        copies = (0 if kind == 1 else 1) + (size if grows and t == 1 else 0)
        moves = (1 if kind == 1 else 0) + (size if grows and t == 0 else 0)
        if armed and armed <= copies:
            armed = 0
            out.append(f"failed {size} {caps[t]} {a[h] if size else -1}")
            continue
        if armed:
            armed -= copies
        if grows:
            caps[t] = 2 * caps[t] if caps[t] else 1
        a.append(item)
        out.append(f"{size + 1} {caps[t]} {copies} {moves} {a[h]}")
    for t in range(2):
        rest = queues[t][heads[t]:]
        out.append(" ".join(map(str, rest)) if rest else "-")
    print("\n".join(out))


main()
