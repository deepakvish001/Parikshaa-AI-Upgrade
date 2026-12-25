import sys


def main():
    data = list(map(int, sys.stdin.read().split()))
    n, m = data[:2]
    value = data[2 : 2 + n]
    ropes = [(data[2 + n + 2 * i] - 1, data[3 + n + 2 * i] - 1) for i in range(m)]
    left = [0] * n
    for u, v in ropes:
        left[u] += 1
        left[v] += 1
    used = [False] * m

    def play():
        best = None
        for i, (u, v) in enumerate(ropes):
            if used[i]:
                continue
            used[i] = True
            left[u] -= 1
            left[v] -= 1
            gain = (value[u] if left[u] == 0 else 0) + (value[v] if left[v] == 0 else 0)
            score = gain + play() if gain else -play()
            used[i] = False
            left[u] += 1
            left[v] += 1
            if best is None or score > best:
                best = score
        return 0 if best is None else best

    print(play())


main()
