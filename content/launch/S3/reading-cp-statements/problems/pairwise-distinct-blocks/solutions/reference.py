import sys

out = []
MAXN = 200000


def main():
    data = sys.stdin.buffer.read().split()
    t = int(data[0])
    pos = 1
    # 1 seen-array for everything: seen[v] is True when code v is in the open block.
    seen = [False] * (MAXN + 1)
    for tc in range(t):
        n = int(data[pos])
        a = [int(x) for x in data[pos + 1:pos + 1 + n]]
        pos += 1 + n
        lengths = []
        start = 0
        for i in range(n):
            v = a[i]
            if seen[v]:
                # v is already in the open block: close it before v. Clear only the
                # codes this block used, a[start..i-1], not the whole array.
                for j in range(start, i):
                    seen[a[j]] = False
                lengths.append(i - start)                                      # viz: cut
                start = i
            seen[v] = True
        for j in range(start, n):
            seen[a[j]] = False
        lengths.append(n - start)
        out.append(str(len(lengths)))
        out.append(" ".join(map(str, lengths)))                               # viz: done
    sys.stdout.write("\n".join(out) + "\n")


main()
