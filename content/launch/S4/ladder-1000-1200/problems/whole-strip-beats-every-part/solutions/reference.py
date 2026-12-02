import sys


def main():
    data = sys.stdin.buffer.read().split()
    t = int(data[0])
    pos = 1
    out = []
    for _ in range(t):
        n = int(data[pos])
        a = [int(x) for x in data[pos + 1:pos + 1 + n]]
        pos += 1 + n
        total = sum(a)
        # Every block except the whole strip leaves out plot 1 or plot n (or both), so it lies
        # inside a[0..n-2] or inside a[1..n-1]. Find the best block in each part (Kadane).
        best = a[0]  # plot 1 alone is a real block that is not the whole strip (n >= 2)
        for lo, hi in ((0, n - 2), (1, n - 1)):
            cur = 0
            for i in range(lo, hi + 1):
                cur = max(a[i], cur + a[i])  # the best block that ends at plot i
                best = max(best, cur)  # viz: step
        # The whole strip must earn strictly more than every other block.
        out.append("YES" if total > best else "NO")
    sys.stdout.write("\n".join(out) + "\n")


main()
