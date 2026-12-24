import sys


def main():
    data = list(map(int, sys.stdin.read().split()))
    m, n, r, away = data[:4]
    cap = data[4:4 + m]
    water = cap[:]
    back_at = [0] * m
    out = []
    for i, x in enumerate(data[4 + m:4 + m + n]):
        pick = -1
        for j in range(m):
            if back_at[j] <= i and (pick < 0 or water[j] > water[pick]):
                pick = j
        if pick < 0 or water[pick] < x:
            out.append(0)
            continue
        out.append(pick + 1)
        water[pick] -= x
        if water[pick] < r:
            water[pick] = cap[pick]
            back_at[pick] = i + away + 1
    print(*out)


main()
