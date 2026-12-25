import sys


def main():
    data = list(map(int, sys.stdin.read().split()))
    n, d, q = data[:3]
    vote = [0] * (n + 1)
    count = [0] * (d + 1)
    stamp = [0] * (d + 1)
    clock = 0
    for i in range(q):
        student, wanted = data[3 + 2 * i], data[4 + 2 * i]
        old = vote[student]
        if old != wanted:
            for x, step in ((old, -1), (wanted, 1)):
                if x:
                    clock += 1
                    count[x] += step
                    stamp[x] = clock
            vote[student] = wanted
        best = 0
        for x in range(1, d + 1):
            if count[x] and (not best or count[x] > count[best] or (count[x] == count[best] and stamp[x] < stamp[best])):
                best = x
        print(best)


main()
