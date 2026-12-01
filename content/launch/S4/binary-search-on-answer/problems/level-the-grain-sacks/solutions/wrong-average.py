import sys


def main():
    # Mistake: spread the total evenly over all sacks, as if grain could move both ways.
    data = sys.stdin.buffer.read().split()
    n = int(data[0])
    a = [int(t) for t in data[1:1 + n]]
    total = sum(a)
    print((total + n - 1) // n)


main()
