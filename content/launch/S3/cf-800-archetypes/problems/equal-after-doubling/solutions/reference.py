import sys

out = []


def main():
    data = sys.stdin.buffer.read().split()
    t = int(data[0])
    pos = 1
    for _ in range(t):
        n = int(data[pos])
        a = [int(x) for x in data[pos + 1:pos + 1 + n]]
        pos += 1 + n
        parts = []
        for v in a:
            # Write v = x * 2^e with x odd. Doubling only raises e; x never changes.
            x, e = v, 0
            while x % 2 == 0:
                x //= 2
                e += 1
            parts.append((x, e))                                               # viz: strip
        same = all(p[0] == parts[0][0] for p in parts)
        top = max(p[1] for p in parts)
        # The cheapest common value is x * 2^top, the largest number: no 1 doubles past it.
        out.append(str(sum(top - p[1] for p in parts)) if same else "-1")      # viz: answer
    sys.stdout.write("\n".join(out) + "\n")


main()
