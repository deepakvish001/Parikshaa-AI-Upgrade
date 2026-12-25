import sys


def who_moves(n, pairs):
    # pairs is a list of (a, b). Return (student, count).
    degree = [0] * (n + 1)
    for a, b in pairs:
        degree[a] += 1
        degree[b] += 1
    alone = [0] * (n + 1)
    for a, b in pairs:
        alone[a] += int(degree[b] == 1)  # viz: left
        alone[b] += int(degree[a] == 1)
    best = 1
    for v in range(2, n + 1):
        if alone[v] > alone[best]:
            best = v
    return best, alone[best] + sum(1 for v in range(1, n + 1) if degree[v] == 0 and v != best)


def main():
    data = sys.stdin.read().split()
    n, m = int(data[0]), int(data[1])
    pairs = [(int(data[2 + 2 * i]), int(data[3 + 2 * i])) for i in range(m)]
    print(*who_moves(n, pairs))


main()
