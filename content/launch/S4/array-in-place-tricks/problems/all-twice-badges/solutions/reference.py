import sys


def main():
    data = sys.stdin.buffer.read().split()
    n = int(data[0])
    a = [int(x) for x in data[1:1 + n]]
    # Card v owns index v - 1. The first scan of v makes a[v - 1] negative. A later scan that
    # finds a[v - 1] already negative is the second scan of v. Read every card with abs().
    twice = []
    for i in range(n):
        v = abs(a[i])
        if a[v - 1] < 0:
            twice.append(v)  # viz: twice
        else:
            a[v - 1] = -a[v - 1]  # viz: mark
    # The repeats were found in scan order; the answer wants increasing order.
    twice.sort()
    sys.stdout.write((" ".join(map(str, twice)) if twice else "NONE") + "\n")


main()
