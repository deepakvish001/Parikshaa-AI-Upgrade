import sys


def percent_marks(got, out_of, bonus):
    result = []
    for i in range(len(got)):
        p = got[i] * 100.0 / out_of[i] + bonus
        if p > 100:
            p = 100.0
        result.append(p)
    return result


def main():
    data = sys.stdin.read().split()
    at = 1
    for _ in range(int(data[0])):
        n, bonus = int(data[at]), int(data[at + 1])
        at += 2
        got = [float(x) for x in data[at:at + n]]
        at += n
        out_of = [int(x) for x in data[at:at + n]]
        at += n
        print(" ".join("%.6f" % p for p in percent_marks(got, out_of, bonus)))


main()
