import sys


def main():
    data = sys.stdin.buffer.read().split()
    n, x = int(data[0]), int(data[1])
    a = [int(v) for v in data[2:2 + n]]   # a[0..n-1], the codes of bulbs 1..n
    ans = 0
    # TODO: count the stretches whose XOR is x
    print(ans)


main()
