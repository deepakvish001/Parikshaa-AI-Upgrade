import sys


def next_perm(d):
    # d is a list of digits. Changes d into the next arrangement in dictionary order
    # and returns True, or returns False (d unchanged) if d is already the largest.
    p = len(d) - 2
    while p >= 0 and d[p] >= d[p + 1]:
        p -= 1
    if p < 0:
        return False  # viz: none
    q = len(d) - 1
    while d[q] <= d[p]:
        q -= 1
    d[p], d[q] = d[q], d[p]  # viz: swap
    d[p + 1:] = reversed(d[p + 1:])  # viz: tail
    return True


def next_bigger(n):
    # The smallest number bigger than n with the same digits, or -1.
    d = list(str(n))
    if not next_perm(d):
        return -1
    return int("".join(d))


def main():
    data = sys.stdin.buffer.read().split()
    t = int(data[0])
    out = [str(next_bigger(int(data[1 + q]))) for q in range(t)]
    sys.stdout.write("\n".join(out) + "\n")


main()
