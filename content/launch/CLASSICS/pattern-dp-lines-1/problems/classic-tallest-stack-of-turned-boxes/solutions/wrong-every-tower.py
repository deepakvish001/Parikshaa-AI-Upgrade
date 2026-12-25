import sys


def main():
    data = list(map(int, sys.stdin.read().split()))
    n = data[0]
    boxes = [data[1 + 3 * i: 4 + 3 * i] for i in range(n)]
    used = [False] * n

    def go(w, d, h):
        best = 0
        for i in range(n):
            if used[i]:
                continue
            a, b, c = boxes[i]
            used[i] = True
            for x, y, z in {(a, b, c), (a, c, b), (b, a, c), (b, c, a), (c, a, b), (c, b, a)}:
                if x <= w and y <= d and z <= h:
                    best = max(best, z + go(x, y, z))
            used[i] = False
        return best

    big = 10**7
    print(go(big, big, big))


main()
