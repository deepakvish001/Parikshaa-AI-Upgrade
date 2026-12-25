import sys


def main():
    data = sys.stdin.read().split()
    s = data[0]
    m = int(data[1])
    holes = data[2:2 + m]
    good = []
    for p in range(len(s) - m + 1):
        bad = 0
        for j in range(m):
            if s[p + j] not in holes[j]:
                bad += 1
                if bad > 1:
                    break
        if bad <= 1:
            good.append(p + 1)
    print(len(good), good[0] if good else 0)


main()
