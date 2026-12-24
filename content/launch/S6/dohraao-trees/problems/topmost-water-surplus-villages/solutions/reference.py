import sys


def surplus_boards(n, parent, w):
    # parent[i] for i = 2..n, w[i] for i = 1..n. Return (boards, villages covered).
    total = list(w)
    for i in range(n, 1, -1):
        total[parent[i]] += total[i]  # viz: add
    inside = [False] * (n + 1)
    boards = covered = 0
    for i in range(1, n + 1):
        if i > 1 and inside[parent[i]]:
            inside[i] = True
        elif total[i] >= 0:
            inside[i] = True
            boards += 1
        if inside[i]:
            covered += 1
    return boards, covered


def main():
    data = sys.stdin.read().split()
    n = int(data[0])
    w = [0] + [int(x) for x in data[1:n + 1]]
    parent = [0, 0] + [int(x) for x in data[n + 1:]]
    print(*surplus_boards(n, parent, w))


main()
