import sys


def main():
    data = sys.stdin.read().split()
    n, m = int(data[0]), int(data[1])
    kept, struck = [], 0

    def fits(x, rows):
        return all(bin(x & mask).count("1") % 2 == p for mask, p in rows)

    for i in range(m):
        row = (int(data[2 + 2 * i], 2), int(data[3 + 2 * i]))
        if any(fits(x, kept + [row]) for x in range(1 << n)):
            kept.append(row)
        else:
            struck += 1
    seen = [set() for _ in range(n)]
    for x in range(1 << n):
        if fits(x, kept):
            for j in range(n):
                seen[j].add(x >> (n - 1 - j) & 1)
    print(struck)
    print("".join("?" if len(s) == 2 else "M" if 1 in s else "P" for s in seen))


main()
