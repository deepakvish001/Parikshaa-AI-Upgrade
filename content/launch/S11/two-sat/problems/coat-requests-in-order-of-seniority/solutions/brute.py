import sys


def main():
    data = list(map(int, sys.stdin.read().split()))
    n, m, q = data[:3]
    rules = data[3:3 + 2 * m]
    def holds(mask, w):
        return (mask >> (abs(w) - 1) & 1) == (1 if w > 0 else 0)
    alive = [s for s in range(1 << n) if all(holds(s, rules[2 * i]) or holds(s, rules[2 * i + 1]) for i in range(m))]
    if not alive:
        print("NO")
        return
    out = []
    for w in data[3 + 2 * m:]:
        keep = [s for s in alive if holds(s, w)]
        if keep:
            alive = keep
        out.append("1" if keep else "0")
    print("".join(out))


main()
