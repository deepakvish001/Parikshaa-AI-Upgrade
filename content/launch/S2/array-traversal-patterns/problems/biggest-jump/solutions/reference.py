import sys


def biggest_jump(a):
    # Look at every pair of neighbours. The jump is the size of the change, so a drop counts too.
    best = 0
    for i in range(1, len(a)):
        d = a[i] - a[i - 1]
        if d < 0:
            d = -d
        if d > best:  # viz: jump
            best = d  # viz: record
    return best


def main():
    data = sys.stdin.buffer.read().split()
    n = int(data[0])
    a = [int(x) for x in data[1:1 + n]]
    sys.stdout.write(str(biggest_jump(a)) + "\n")


main()
