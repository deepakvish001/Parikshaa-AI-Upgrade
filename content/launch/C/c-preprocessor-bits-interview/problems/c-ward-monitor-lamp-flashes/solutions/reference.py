import sys

HALVES = [2 ** b for b in range(32)]


def ones_below(x, halves):
    total = 0
    for half in halves:
        total += (x >> 1) // half * half
        rest = x % (half + half)
        if rest > half:
            total += rest - half
    return total


def main():
    data = sys.stdin.read().split()
    seen = {}
    out = []
    for i in range(int(data[0])):
        l, r, working = map(int, data[1 + 3 * i:4 + 3 * i])
        halves = seen.get(working)
        if halves is None:
            halves = seen[working] = [h for h in HALVES if working & h]
        out.append(ones_below(r + 1, halves) - ones_below(l, halves))
    print("\n".join(map(str, out)))


main()
