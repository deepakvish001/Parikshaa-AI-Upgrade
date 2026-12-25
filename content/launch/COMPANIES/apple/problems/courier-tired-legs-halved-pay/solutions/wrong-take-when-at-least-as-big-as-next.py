import sys


def main():
    data = sys.stdin.read().split()
    v = [int(x) for x in data[1:]] + [0]
    t = total = 0
    for i in range(len(v) - 1):
        got = v[i] >> min(t, 40)
        if got > 0 and got >= v[i + 1] // 2:
            total += got
            t += 1
        else:
            t = max(t - 1, 0)
    print(total)


main()
