import sys


def best_average(p, t, m):
    # p[i] of the t[i] students of class i pass. Return the best average rate.
    def gain(i):
        return (t[i] - p[i]) / (t[i] * (t[i] + 1))

    for _ in range(m):
        i = max(range(len(p)), key=gain)
        p[i], t[i] = p[i] + 1, t[i] + 1
    return sum(a / b for a, b in zip(p, t)) / len(p)


def main():
    data = sys.stdin.read().split()
    n, m = int(data[0]), int(data[1])
    p = [int(x) for x in data[2:2 + 2 * n:2]]
    t = [int(x) for x in data[3:3 + 2 * n:2]]
    print("%.6f" % best_average(p, t, m))


import heapq

main()
