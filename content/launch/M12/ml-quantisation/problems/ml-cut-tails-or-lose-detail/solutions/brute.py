import sys


def nearest(v):
    low = int(v // 1)
    part = v - low
    if part < 0.5 or (part == 0.5 and low % 2 == 0):
        return low
    return low + 1


def main():
    data = sys.stdin.read().split()
    at = 1
    for _ in range(int(data[0])):
        n, b, K = int(data[at]), int(data[at + 1]), int(data[at + 2])
        at += 3
        x = [float(v) for v in data[at:at + n]]
        at += n
        peak = max(abs(v) for v in x)
        if peak == 0:
            print("1 0.000000000 0.000000000 0.000000000")
            continue
        top = 2 ** (b - 1) - 1
        tried = []
        for j in range(1, K + 1):
            c = peak * j / K
            gap = c / top
            cut = rounding = 0.0
            for v in x:
                if v > c:
                    cut += (v - c) ** 2
                elif v < -c:
                    cut += (v + c) ** 2
                else:
                    rounding += (v - gap * nearest(v / gap)) ** 2
            tried.append(((cut + rounding) / n, j, cut / n, rounding / n))
        least = min(tried)[0]
        for error, j, cut, rounding in tried:
            if error < least + 1e-9:
                print("%d %.9f %.9f %.9f" % (j, error, cut, rounding))
                break


main()
