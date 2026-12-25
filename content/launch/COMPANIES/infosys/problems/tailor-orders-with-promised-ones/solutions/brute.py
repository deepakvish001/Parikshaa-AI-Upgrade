import sys


def main():
    data = sys.stdin.read().split()
    n = int(data[0])
    jobs = [tuple(map(int, data[1 + 3 * i:4 + 3 * i])) for i in range(n)]
    jobs.sort(key=lambda j: j[1])
    best = None
    for mask in range(1 << n):
        t, c, ok = 0, 0, True
        for i, (d, dead, m) in enumerate(jobs):
            if mask >> i & 1:
                t += d
                c += 1
                if t > dead:
                    ok = False
                    break
            elif m:
                ok = False
                break
        if ok and (best is None or (c, -t) > best):
            best = (c, -t)
    if best is None:
        print(-1)
    else:
        print(best[0], -best[1])


main()
