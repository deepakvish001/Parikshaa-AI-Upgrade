import sys


def curd_size(factors):
    big = 1
    for f in factors:
        big *= round(f * 10000)
    if big == 0:
        return 0.0, 0
    digits = str(big)
    e = len(digits) - 1 - 4 * len(factors)
    m = float(digits[0] + "." + (digits[1:25] or "0"))
    if round(m, 6) >= 10:
        return 1.0, e + 1
    return m, e


def main():
    data = sys.stdin.read().split()
    at = 1
    for _ in range(int(data[0])):
        n = int(data[at])
        at += 1
        factors = [float(x) for x in data[at:at + n]]
        at += n
        m, e = curd_size(factors)
        print("%.6f %d" % (m, e))


main()
