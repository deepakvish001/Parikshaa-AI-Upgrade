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
        s1, s2 = 0, 0
        # TODO: s1 = XOR of the checksums of all stretches, s2 = XOR of a[i] ^ a[j] over pairs
        out.append(f"{s1} {s2}")
    sys.stdout.write("\n".join(out) + "\n")


main()
