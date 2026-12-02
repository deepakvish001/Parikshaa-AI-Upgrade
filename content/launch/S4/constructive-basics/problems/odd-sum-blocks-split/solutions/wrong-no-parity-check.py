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
        # BUG: only checks that there are enough odd entries; forgets that the leftover
        # odd entries all land in the last booklet, so c - k must be even
        if len(odd) >= k:
            out.append("YES")
            out.append(" ".join(map(str, odd[:k - 1] + [n])))
        else:
            out.append("NO")
    sys.stdout.write("\n".join(out) + "\n")


main()
