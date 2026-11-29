import sys


def reverse_range(a, lo, hi):
    # Reverse boxes lo to hi of a in place, with two indexes walking inwards.
    while lo < hi:
        tmp = a[lo]
        a[lo] = a[hi]
        a[hi] = tmp
        lo += 1
        hi -= 1


def rotate_huge(a, k, d):
    # Turn a by k steps to the left (d = "L") or to the right (d = "R"), in place.
    n = len(a)
    s = k % n  # viz: reduce
    if d == "R":
        s = (n - s) % n  # viz: flip
    reverse_range(a, 0, s - 1)  # viz: first
    reverse_range(a, s, n - 1)  # viz: second
    reverse_range(a, 0, n - 1)  # viz: whole


def main():
    data = sys.stdin.buffer.read().split()
    t = int(data[0])
    pos = 1
    out = []
    for _ in range(t):
        n, k, d = int(data[pos]), int(data[pos + 1]), data[pos + 2].decode()
        a = [int(v) for v in data[pos + 3:pos + 3 + n]]
        pos += 3 + n
        rotate_huge(a, k, d)
        out.append(" ".join(map(str, a)))
    sys.stdout.write("\n".join(out) + "\n")


main()
