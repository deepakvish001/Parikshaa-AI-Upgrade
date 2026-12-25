import sys


def main():
    data = iter(map(int, sys.stdin.read().split()))
    n, q = next(data), next(data)
    room = [next(data) for _ in range(n)]
    for _ in range(q):
        t, l, r = next(data), next(data), next(data)
        if t == 1:
            x = next(data)
            trips = 0
            for i in range(l - 1, r):
                if room[i] is not None:
                    room[i] -= x
                    if room[i] < 0:
                        room[i] = None
                        trips += 1
            print(trips)
        else:
            room[l - 1] = r


main()
