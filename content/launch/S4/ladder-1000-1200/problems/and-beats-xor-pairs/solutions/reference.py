import sys


def main():
    data = sys.stdin.buffer.read().split()
    t = int(data[0])
    pos = 1
    out = []
    for _ in range(t):
        n = int(data[pos])
        pos += 1
        a = [int(x) for x in data[pos:pos + n]]
        pos += n
        # cnt[b] = how many codes seen so far have bit length b (b = 0 only for the code 0).
        # Two codes are a steady pair exactly when their bit lengths are equal.
        cnt = [0] * 32
        ans = 0
        for i in range(n):
            x = a[i]
            b = x.bit_length()
            ans += cnt[b]  # viz: pair
            cnt[b] += 1
        out.append(str(ans))  # viz: case
    sys.stdout.write("\n".join(out) + "\n")


main()
