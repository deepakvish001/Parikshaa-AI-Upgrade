import sys


def main():
    data = sys.stdin.read().split()
    pos = 1
    for _ in range(int(data[0])):
        n = int(data[pos])
        pos += 1
        last, total = {}, {}
        for i in range(n):
            s, a = data[pos], int(data[pos + 1])
            pos += 2
            total[s] = total.get(s, 0) + a
            if s in last:
                p = last[s]
                print("%d %.4f %d" % (a - p, (a / p - 1) * 100, total[s]))
            else:
                print("NaN NaN %d" % total[s])
            last[s] = a


main()
