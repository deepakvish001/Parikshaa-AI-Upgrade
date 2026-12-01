import sys

sys.setrecursionlimit(20000)


def reverse_from(a, i):
    # Reverse a in place. i is the left index of the next pair, j its mirror.
    j = len(a) - 1 - i
    # Base case: the indexes met (odd n) or crossed (even n). Nothing is left to swap.
    if i >= j:
        return  # viz: base
    tmp = a[i]
    a[i] = a[j]
    a[j] = tmp  # viz: swap
    # Leap of faith: reverse_from(a, i + 1) reverses the middle part a[i + 1 .. j - 1].
    reverse_from(a, i + 1)


def main():
    data = sys.stdin.buffer.read().split()
    n = int(data[0])
    a = [int(x) for x in data[1:1 + n]]
    out = []
    reverse_from(a, 0)
    out.append(" ".join(map(str, a)))  # viz: print
    sys.stdout.write("\n".join(out) + "\n")


main()
