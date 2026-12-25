import sys


def main():
    data = list(map(int, sys.stdin.read().split()))
    m, n = data[0], data[1]
    b = data[2:2 + m]
    rows = sorted(((data[3 + m + 2 * i], data[2 + m + 2 * i]) for i in range(n)), reverse=True)
    used = [False] * m
    income = 0
    for w, d in rows[:3000]:
        best = -1
        for t in range(d):
            if not used[t] and (best < 0 or b[t] > b[best]):
                best = t
        if best >= 0:
            used[best] = True
            income += w + b[best]
    print(income)


main()
