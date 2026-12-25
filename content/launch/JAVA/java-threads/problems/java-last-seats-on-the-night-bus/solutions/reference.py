import sys


def main():
    data = list(map(int, sys.stdin.read().split()))
    seats, q, p = data[0], data[1], 2
    free = seats
    out = []
    for _ in range(q):
        kind = data[p]
        if kind == 3:
            m, k = data[p + 1], data[p + 2]
            p += 3
            got = min(m, free // k)
            free -= got * k
            out.append(f"{got} {free}")
            continue
        k = data[p + 1]
        p += 2
        ok = k <= (free if kind == 1 else seats - free)
        if ok:
            free += -k if kind == 1 else k
        out.append(f"{'yes' if ok else 'no'} {free}")
    print("\n".join(out))


main()
