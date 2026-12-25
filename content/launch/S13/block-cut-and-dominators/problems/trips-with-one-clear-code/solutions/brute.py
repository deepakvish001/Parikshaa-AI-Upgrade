import sys


def main():
    data = list(map(int, sys.stdin.read().split()))
    n, m = data[0], data[1]
    near = [[] for _ in range(n + 1)]
    for i in range(m):
        a, b, c = data[2 + 3 * i:5 + 3 * i]
        near[a].append((b, c))
        near[b].append((a, c))
    pairs = total = 0

    def drive(at, code, used, codes):
        codes[at].add(code)
        for x, c in near[at]:
            if x not in used:
                drive(x, code ^ c, used | {x}, codes)

    for start in range(1, n + 1):
        codes = [set() for _ in range(n + 1)]
        drive(start, 0, frozenset([start]), codes)
        for end in range(start + 1, n + 1):
            if len(codes[end]) == 1:
                pairs += 1
                total += min(codes[end])
    print(pairs, total)


main()
