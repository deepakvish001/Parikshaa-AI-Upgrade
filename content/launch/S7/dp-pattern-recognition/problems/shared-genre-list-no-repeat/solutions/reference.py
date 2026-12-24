import sys


def longest_shared(a, b):
    prev = [[0] * 5 for _ in range(len(b) + 1)]
    for x in a:
        cur = [[0] * 5 for _ in range(len(b) + 1)]
        g = "ABCDE".index(x)
        for j, y in enumerate(b, 1):
            cell = list(map(max, prev[j], cur[j - 1]))
            if x == y:
                old = prev[j - 1][:]
                old[g] = 0
                cell[g] = max(cell[g], max(old) + 1)  # viz: match
            cur[j] = cell
        prev = cur
    return max(prev[-1])


def main():
    a, b = sys.stdin.read().split()
    print(longest_shared(a, b))


main()
