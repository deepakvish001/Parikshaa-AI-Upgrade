import sys


def main():
    data = sys.stdin.buffer.read().split()
    n = int(data[0])
    a = [0] + [int(x) for x in data[1:1 + n]]   # a[1..n]
    ans = 0
    # TODO: count the stretches with as many odd readings as even readings
    print(ans)


main()
