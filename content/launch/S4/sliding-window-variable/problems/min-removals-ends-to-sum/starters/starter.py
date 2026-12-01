import sys


def main():
    data = sys.stdin.buffer.read().split()
    n, x = int(data[0]), int(data[1])
    w = [int(v) for v in data[2:2 + n]]   # w[0..n-1], the loads from front to back
    ans = 0
    # TODO: the fewest end wagons that hold exactly x tonnes, or -1
    print(ans)


main()
