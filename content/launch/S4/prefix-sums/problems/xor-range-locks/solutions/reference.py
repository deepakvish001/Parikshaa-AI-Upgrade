import sys


def main():
    data = sys.stdin.buffer.read().split()
    n, q = int(data[0]), int(data[1])
    a = [int(x) for x in data[2:2 + n]]
    out = []
    # px[i] = XOR of the first i codes. px[0] = 0, because x ^ 0 = x: XOR of no codes is 0.
    px = [0] * (n + 1)
    for i in range(1, n + 1):
        # a is 0-based, so the code of locker i is a[i - 1].
        px[i] = px[i - 1] ^ a[i - 1]   # viz: build
    pos = 2 + n
    for _ in range(q):
        l, r = int(data[pos]), int(data[pos + 1])
        pos += 2
        # px[l - 1] holds lockers 1..l-1 a second time, and x ^ x = 0 cancels them.
        ans = px[r] ^ px[l - 1]
        out.append(ans)   # viz: answer
    sys.stdout.write("\n".join(map(str, out)) + "\n")


main()
