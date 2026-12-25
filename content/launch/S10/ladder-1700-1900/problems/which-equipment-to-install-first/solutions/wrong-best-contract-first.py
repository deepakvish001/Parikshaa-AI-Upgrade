import sys


def main():
    data = sys.stdin.read().split()
    n, m = int(data[0]), int(data[1])
    t = [int(x) for x in data[2:2 + n]]
    waiting = []
    for j in range(m):
        need = {i for i in range(n) if data[3 + n + 2 * j][i] == "1"}
        waiting.append((int(data[2 + n + 2 * j]), need))
    have = set()
    day = total = 0
    while waiting:
        pick = max(waiting, key=lambda c: c[0] / sum(t[i] for i in c[1] - have))
        day += sum(t[i] for i in pick[1] - have)
        have |= pick[1]
        left = []
        for p, need in waiting:
            if need <= have:
                total += p * day
            else:
                left.append((p, need))
        waiting = left
    print(total)


main()
