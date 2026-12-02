import sys


def main():
    data = sys.stdin.buffer.read().split()
    n = int(data[0])
    a = [int(t) for t in data[1:1 + n]]
    s = 0
    for i in range(n):
        s += a[i]  # viz: add
    # Python's // always rounds down (towards minus infinity), also for a negative s.
    lo = s // n  # viz: floor
    # The ceiling of s / n is minus the floor of -s / n.
    hi = -((-s) // n)  # viz: ceil
    sys.stdout.write(f"{lo} {hi}\n")


main()
