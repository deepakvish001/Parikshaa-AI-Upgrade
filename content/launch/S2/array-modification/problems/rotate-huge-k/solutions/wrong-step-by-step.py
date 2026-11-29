import sys


# Wrong: turns the wheel one step at a time, k times, and never uses k % n. Each step moves
# all n values, so the work is k * n; with k up to 10^18 it never finishes.
def rotate_huge(a, k, d):
    n = len(a)
    for _ in range(k):
        if d == "L":
            first = a[0]
            for i in range(n - 1):
                a[i] = a[i + 1]
            a[n - 1] = first
        else:
            last = a[n - 1]
            for i in range(n - 1, 0, -1):
                a[i] = a[i - 1]
            a[0] = last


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
