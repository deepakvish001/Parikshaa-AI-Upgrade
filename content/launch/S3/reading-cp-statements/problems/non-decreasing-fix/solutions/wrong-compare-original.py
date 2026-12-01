import sys

# Bug: compares each slab with the ORIGINAL height of the slab before it, not with
# the height that slab has after being raised. For 5 1 1 it raises the second slab
# by 4, then sees 1 >= 1 and leaves the third slab at 1, below the raised 5:
# it prints 4 6 instead of 8 11.


def main():
    data = sys.stdin.buffer.read().split()
    t = int(data[0])
    pos = 1
    out = []
    for _ in range(t):
        n = int(data[pos])
        a = [int(x) for x in data[pos + 1:pos + 1 + n]]
        pos += 1 + n
        cost_flat = 0
        cost_step = 0
        for i in range(1, n):
            cost_flat += max(0, a[i - 1] - a[i])
            cost_step += max(0, a[i - 1] + 1 - a[i])
        out.append(f"{cost_flat} {cost_step}")
    sys.stdout.write("\n".join(out) + "\n")


main()
