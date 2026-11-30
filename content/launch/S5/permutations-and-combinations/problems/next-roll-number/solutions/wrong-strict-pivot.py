import sys


def next_order(a):
    n = len(a)
    i = n - 2
    # Wrong: > instead of >= (and < instead of <= below). With equal neighbours the walk
    # stops too early: in 1 2 2 it takes the first 2 as the pivot, swaps it with the other 2,
    # and prints the same roll number again as "next".
    while i >= 0 and a[i] > a[i + 1]:
        i -= 1
    if i >= 0:
        j = n - 1
        while a[j] < a[i]:
            j -= 1
        a[i], a[j] = a[j], a[i]
    lo, hi = i + 1, n - 1
    while lo < hi:
        a[lo], a[hi] = a[hi], a[lo]
        lo += 1
        hi -= 1
    return i >= 0


def main():
    data = sys.stdin.buffer.read().split()
    t = int(data[0])
    pos = 1
    out = []
    for _ in range(t):
        n = int(data[pos])
        a = [int(x) for x in data[pos + 1:pos + 1 + n]]
        pos += 1 + n
        found = next_order(a)
        out.append(("next " if found else "wrapped ") + " ".join(map(str, a)))
    sys.stdout.write("\n".join(out) + "\n")


main()
