import sys


def fewest_hops(n, tag):
    # tag[i] is the tag of locker i. Return the fewest moves from 0 to n - 1.
    groups = {}
    for i in range(n):
        groups.setdefault(tag[i], []).append(i)
    moves = [-1] * n
    moves[0] = 0
    queue = [0]
    for i in queue:
        near = list(groups.get(tag[i], []))
        near.append(i - 1)
        near.append(i + 1)
        for j in near:
            if 0 <= j < n and moves[j] == -1:
                moves[j] = moves[i] + 1  # viz: reach
                queue.append(j)
    return moves[n - 1]


def main():
    data = sys.stdin.read().split()
    n = int(data[0])
    tag = [int(x) for x in data[1:1 + n]]
    print(fewest_hops(n, tag))


main()
