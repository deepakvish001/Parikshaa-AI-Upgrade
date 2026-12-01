import sys


def strings_needed(xs, length):
    count = 1
    start = xs[0]
    for v in xs:
        if v > start + length:
            count += 1
            start = v
    return count


def shortest_string(pos, k):
    # Correct but slow: tries the lengths 0, 1, 2, ... one by one until k strings are enough.
    # With answers near 10^6 and thousands of houses that is billions of steps.
    xs = sorted(pos)
    length = 0
    while strings_needed(xs, length) > k:
        length += 1
    return length


data = sys.stdin.buffer.read().split()
t = int(data[0])
p = 1
out = []
for _ in range(t):
    n, k = int(data[p]), int(data[p + 1])
    p += 2
    pos = [int(x) for x in data[p:p + n]]
    p += n
    out.append(str(shortest_string(pos, k)))
sys.stdout.write("\n".join(out) + "\n")
