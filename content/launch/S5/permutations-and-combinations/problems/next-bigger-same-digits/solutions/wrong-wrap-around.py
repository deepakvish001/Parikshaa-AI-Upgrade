import sys


# Wrong: when there is no pivot (the digits never go up from the right), it still
# reverses the whole number, the way C++ next_permutation wraps to the smallest
# arrangement, and prints that instead of -1: 4321 gives 1234, and 210 gives 12.
def next_bigger(n):
    d = list(str(n))
    p = len(d) - 2
    while p >= 0 and d[p] >= d[p + 1]:
        p -= 1
    if p >= 0:
        q = len(d) - 1
        while d[q] <= d[p]:
            q -= 1
        d[p], d[q] = d[q], d[p]
    d[p + 1:] = reversed(d[p + 1:])
    return int("".join(d))


data = sys.stdin.buffer.read().split()
t = int(data[0])
print("\n".join(str(next_bigger(int(data[1 + q]))) for q in range(t)))
