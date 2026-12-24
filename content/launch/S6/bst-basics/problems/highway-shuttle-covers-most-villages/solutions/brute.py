import sys


def main():
    data = sys.stdin.read().split()
    n = int(data[0])
    val, left, right = [0] * (n + 1), [0] * (n + 1), [0] * (n + 1)
    for i in range(1, n + 1):
        val[i], left[i], right[i] = map(int, data[3 * i - 2:3 * i + 1])
    d = int(data[-1])
    best, first = 0, 0
    for s in val[1:]:
        inside = 0
        for v in val[1:]:
            if s <= v <= s + d:
                inside += 1
        if inside > best or (inside == best and s < first):
            best, first = inside, s
    print(best, first)


main()
