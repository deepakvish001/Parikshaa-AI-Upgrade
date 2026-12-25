import sys


def main():
    data = list(map(int, sys.stdin.read().split()))
    n = data[0]
    jobs = sorted([data[1 + 4 * i:5 + 4 * i] for i in range(n)], key=lambda x: x[1])
    best = [-1]

    # a minute cut from an earlier order also helps later ones, so every full choice of cuts is tried
    def every(i, cuts):
        if i == n:
            now, money = 0, 0
            for (t, d, r, c), cut in zip(jobs, cuts):
                now += t - cut
                money += cut * c
                if now > d:
                    return
            if best[0] < 0 or money < best[0]:
                best[0] = money
            return
        for cut in range(jobs[i][2] + 1):
            every(i + 1, cuts + [cut])

    every(0, [])
    print(best[0])


main()
