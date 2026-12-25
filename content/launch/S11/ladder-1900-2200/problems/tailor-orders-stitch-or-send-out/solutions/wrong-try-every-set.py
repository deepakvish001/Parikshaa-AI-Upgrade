import sys


def main():
    data = list(map(int, sys.stdin.read().split()))
    n = data[0]
    jobs = sorted(zip(data[1::3], data[2::3], data[3::3]), key=lambda j: j[0] / j[1])
    best = 10**18
    for mask in range(1 << n):
        hour = cost = 0
        for i, (t, w, f) in enumerate(jobs):
            if mask >> i & 1:
                hour += t
                cost += w * hour
            else:
                cost += f
        if cost < best:
            best = cost
    print(best)


main()
