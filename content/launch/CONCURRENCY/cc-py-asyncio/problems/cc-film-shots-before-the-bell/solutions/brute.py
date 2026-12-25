import sys


def main():
    data = list(map(int, sys.stdin.read().split()))
    n, k, t = data[0], data[1], data[2]
    bell = t if t >= 0 else 10 ** 9
    free = [0] * k
    out = []
    ends = []
    started = 0
    cut = False
    for i in range(n):
        d, f, v = data[3 + 3 * i: 6 + 3 * i]
        cam = free.index(min(free))
        at = free[cam]
        if t == 0 or at > bell:
            out.append("never")
            cut = True
            continue
        started += 1
        free[cam] = at + d
        if at + d > bell:
            out.append("cut")
            cut = True
        else:
            out.append("spoiled" if f else str(v))
            ends.append(at + d)
    end = bell if cut else max(ends, default=0)
    print(" ".join(["entries"] + out))
    print("peak", min(k, started))
    print("busy", 0, "end", end)


main()
