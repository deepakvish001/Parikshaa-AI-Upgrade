import sys


def main():
    data = sys.stdin.buffer.read().split()
    t = int(data[0])
    out = []
    pos = 1
    for _ in range(t):
        n, k = int(data[pos]), int(data[pos + 1])
        a = data[pos + 2:pos + 2 + n]
        pos += 2 + n
        odd = [i + 1 for i in range(n) if int(a[i]) % 2 != 0]
        # BUG: thinks every booklet must hold exactly 1 odd entry, so it says NO when there
        # are more odd entries than booklets (3 odd entries also make an odd total)
        if len(odd) == k:
            out.append("YES")
            out.append(" ".join(map(str, odd[:k - 1] + [n])))
        else:
            out.append("NO")
    sys.stdout.write("\n".join(out) + "\n")


main()
