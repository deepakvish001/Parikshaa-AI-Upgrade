import sys


def main():
    data = iter(map(int, sys.stdin.read().split()))
    n, q = next(data), next(data)
    size = [next(data) for _ in range(n)]
    owner = [0] * n
    for _ in range(q):
        kind, v = next(data), next(data)
        if kind == 1:
            s = next(data)
            best = -1
            for i in range(n):
                if owner[i] == 0 and size[i] >= s:
                    if best < 0 or size[i] < size[best]:
                        best = i
            if best >= 0:
                owner[best] = v
            print(best + 1 if best >= 0 else -1)
        else:
            spot = -1
            for i in range(n):
                if owner[i] == v:
                    spot = i
            if spot >= 0:
                owner[spot] = 0
                print(spot + 1)
            else:
                print(-1)


main()
