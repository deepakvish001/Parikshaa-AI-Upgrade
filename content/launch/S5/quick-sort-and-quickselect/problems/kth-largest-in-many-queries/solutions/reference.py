import random
import sys

# A fixed seed keeps the dry run the same on every run. The tests are fixed in advance,
# so no test is built against this seed; on a judge with hacking, seed from the clock.
rng = random.Random(2024)


def quickselect(b, idx):
    # Return the item that would sit at index idx (0-based) if b were sorted.
    # Random pivot, three-way split; keep only the part that holds idx.
    while True:
        v = b[rng.randrange(len(b))]
        less = [x for x in b if x < v]
        equal = b.count(v)
        if idx < len(less):
            b = less  # viz: left
        elif idx < len(less) + equal:
            return v  # viz: found
        else:
            idx -= len(less) + equal
            more = [x for x in b if x > v]
            b = more  # viz: right


def kth_largest(a, l, r, k):
    # The k-th largest of a[l..r] (1-based, inclusive) is the (len - k)-th item in sorted order.
    b = a[l - 1:r]
    return quickselect(b, len(b) - k)


def main():
    data = sys.stdin.buffer.read().split()
    n, q = int(data[0]), int(data[1])
    a = [int(x) for x in data[2:2 + n]]
    pos = 2 + n
    out = []
    for _ in range(q):
        l, r, k = int(data[pos]), int(data[pos + 1]), int(data[pos + 2])
        pos += 3
        out.append(str(kth_largest(a, l, r, k)))
    sys.stdout.write("\n".join(out) + "\n")


main()
