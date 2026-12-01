import sys

# Mistake (too slow): no precomputation. Every query pairs the divisors d and x / d for
# d * d <= x. Correct, but 10^5 queries near 2 * 10^5 make about 10^5 * 447 = 4.5 * 10^7
# Python loop steps.
data = sys.stdin.buffer.read().split()
q = int(data[0])
out = []
for t in data[1:1 + q]:
    x = int(t)
    c = 0
    s = 0
    d = 1
    while d * d <= x:
        if x % d == 0:
            c += 1
            s += d
            if d != x // d:
                c += 1
                s += x // d
        d += 1
    out.append(f"{c} {s}")
sys.stdout.write("\n".join(out) + "\n")
