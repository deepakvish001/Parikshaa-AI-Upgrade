import sys


def main():
    data = sys.stdin.buffer.read().split()
    n = int(data[0])
    whole, frac = data[1].decode().split(".")
    h = int(whole) * 100 + int(frac)   # H in hundredths of an hour
    d = [int(x) for x in data[2:2 + n]]
    ans = -1
    # TODO: the smallest speed whose run ends within h hundredths, or -1
    print(ans)


main()
