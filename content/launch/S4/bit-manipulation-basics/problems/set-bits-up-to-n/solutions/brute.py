import sys

# A second, independent correct idea (the samples include N = 10^15, so a page-by-page walk cannot
# check them). Split the pages at the highest power of two 2^k <= N:
#   pages 0 .. 2^k - 1 hold k bits each on exactly half of them: k * 2^(k - 1) ones;
#   pages 2^k .. N each have bit k set (N - 2^k + 1 ones), and below bit k they repeat 0 .. N - 2^k.
# For small N it also walks the pages one by one and checks that both ways agree.


def by_top_bit(n):
    if n <= 0:
        return 0
    k = n.bit_length() - 1
    p = 1 << k
    return k * (p >> 1) + (n - p + 1) + by_top_bit(n - p)


def walk(n):
    return sum(bin(x).count("1") for x in range(1, n + 1))


data = sys.stdin.read().split()
q = int(data[0])
out = []
for k in range(q):
    n = int(data[1 + k])
    ans = by_top_bit(n)
    if n <= 2000:
        assert ans == walk(n)
    out.append(ans)
print("\n".join(map(str, out)))
