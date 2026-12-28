import sys


def best_allowed(emit, move, locked):
    n, K = len(emit), len(move)
    roads = [()]
    for i in range(n):
        longer = []
        for y in roads:
            for b in range(K):
                if locked[i] != -1 and locked[i] != b:
                    continue
                if b > 0 and b % 2 == 0 and (i == 0 or y[-1] not in (b - 1, b)):
                    continue
                longer.append(y + (b,))
        roads = longer
        if not roads:
            return None, i
    top, road = None, None
    for y in roads:
        total = sum(emit[i][y[i]] for i in range(n)) + sum(move[y[i - 1]][y[i]] for i in range(1, n))
        if top is None or total > top or (total == top and y[::-1] < road[::-1]):
            top, road = total, y
    return top, road


def main():
    data = sys.stdin.read().split()
    at = 1

    def row(k):
        nonlocal at
        at += k
        return [float(x) for x in data[at - k:at]]

    for _ in range(int(data[0])):
        n, K = int(data[at]), 2 * int(data[at + 1]) + 1
        at += 2
        locked = [int(x) for x in row(n)]
        move = [row(K) for _ in range(K)]
        emit = [row(K) for _ in range(n)]
        top, road = best_allowed(emit, move, locked)
        if top is None:
            print("impossible", road)
        else:
            print("%.6f" % top)
            print(*road)


main()
