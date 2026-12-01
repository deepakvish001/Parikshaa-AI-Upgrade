import sys

# Bug: a fresh set for every test, but not for every block. After a cut the codes of the
# closed block stay in the set, so any code seen earlier in the test forces a new cut:
# 3 1 2 3 1 2 becomes 4 blocks (3 1 2 | 3 | 1 | 2) instead of 2.
def main():
    data = sys.stdin.buffer.read().split()
    t = int(data[0])
    pos = 1
    out = []
    for _ in range(t):
        n = int(data[pos])
        a = data[pos + 1:pos + 1 + n]
        pos += 1 + n
        seen = set()
        lengths = []
        start = 0
        for i, v in enumerate(a):
            if v in seen:
                lengths.append(i - start)
                start = i
            seen.add(v)
        lengths.append(n - start)
        out.append(str(len(lengths)))
        out.append(" ".join(map(str, lengths)))
    print("\n".join(out))


main()
