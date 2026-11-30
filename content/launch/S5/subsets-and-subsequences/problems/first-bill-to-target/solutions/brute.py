import sys

# Brute force: every choice as a bit string, note 0 as the leftmost bit (bit n - 1).
# Take-first order visits the choices from 11...1 down to 00...0, so try the masks
# from 2^n - 1 down to 0 and print the first one whose sum is k.
data = sys.stdin.read().split()
t = int(data[0])
pos = 1
out = []
for _ in range(t):
    n, k = int(data[pos]), int(data[pos + 1])
    a = [int(x) for x in data[pos + 2:pos + 2 + n]]
    pos += 2 + n
    answer = "-1"
    for mask in range((1 << n) - 1, -1, -1):
        picked = [i for i in range(n) if mask >> (n - 1 - i) & 1]
        if sum(a[i] for i in picked) == k:
            answer = " ".join(str(i + 1) for i in picked)
            break
    out.append(answer)
print("\n".join(out))
