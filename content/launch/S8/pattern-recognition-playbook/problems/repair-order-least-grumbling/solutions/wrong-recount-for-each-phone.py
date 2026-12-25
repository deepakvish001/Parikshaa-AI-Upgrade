import sys


def main():
    import sys
    d = list(map(int, sys.stdin.read().split()))
    jobs = sorted(zip(d[1::2], d[2::2]), key=lambda job: job[0] / job[1])
    best = None
    for out in range(len(jobs)):
        clock = total = 0
        for i, (t, w) in enumerate(jobs):
            if i != out:
                clock += t
                total += w * clock
        if best is None or total < best:
            best = total
    print(best)


main()
