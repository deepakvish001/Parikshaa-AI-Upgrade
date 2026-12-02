import sys


def main():
    data = sys.stdin.buffer.read().split()
    t = int(data[0])
    pos = 1
    out = []
    for _ in range(t):
        n = int(data[pos])
        a = data[pos + 1:pos + 1 + n]
        pos += 1 + n
        s1 = 0     # XOR of the checksums of all stretches
        allx = 0   # XOR of all codes
        for i in range(1, n + 1):
            v = int(a[i - 1])
            # tiffin i is in i * (n - i + 1) stretches; only an odd count leaves it in the XOR
            cnt = i * (n - i + 1)
            if cnt % 2 == 1: s1 ^= v   # viz: count
            allx ^= v
        # in the pairs, every code appears n - 1 times
        s2 = allx if (n - 1) % 2 == 1 else 0
        out.append(f"{s1} {s2}")   # viz: day
    sys.stdout.write("\n".join(out) + "\n")


main()
