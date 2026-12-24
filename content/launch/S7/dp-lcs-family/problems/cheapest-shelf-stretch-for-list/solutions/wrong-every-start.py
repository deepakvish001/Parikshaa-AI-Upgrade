import sys


def main():
    data = sys.stdin.read().split()
    s, t = data[0], data[1]
    cost = [int(x) for x in data[2:]]
    best = (-1, 0)
    for start in range(len(s)):
        got = 0
        rent = 0
        for i in range(start, len(s)):
            rent += cost[i]
            if s[i] == t[got]:
                got += 1
                if got == len(t):
                    if best[0] < 0 or rent < best[0]:
                        best = (rent, start + 1)
                    break
    print(*best)


main()
