import sys


def main():
    d = sys.stdin.read().split()
    n, k, w = int(d[0]), int(d[1]), int(d[2])
    end = [0] * k
    served = [0] * k
    left = 0
    for i in range(n):
        a, t = int(d[3 + 2 * i]), int(d[4 + 2 * i])
        pick = -1
        for j in range(k):
            if end[j] <= a:
                pick = j
                break
        if pick < 0:
            pick = end.index(min(end))
            if end[pick] - a > w:
                left += 1
                continue
        end[pick] = max(end[pick], a) + t
        served[pick] += 1
    print(left, served.index(max(served)) + 1)


main()
