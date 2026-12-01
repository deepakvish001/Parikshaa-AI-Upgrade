import sys

# Bug: "reset only n" read as "reset the first n cells". It clears cnt[0..n-1],
# but the cells this bus used are cnt[x] for its stop codes x, which can be far
# beyond n. A stop code of an earlier bus keeps its count: for buses "5 5 8 8"
# and "8 6 6" it clears cnt[0..2] only and prints 8 3 instead of 6 2.
cnt = [0] * (10 ** 6 + 1)


def main():
    data = sys.stdin.buffer.read().split()
    t = int(data[0])
    pos = 1
    out = []
    for _ in range(t):
        n = int(data[pos])
        vals = data[pos + 1:pos + 1 + n]
        pos += 1 + n
        best_v = 0
        best_c = 0
        for tok in vals:
            x = int(tok)
            cnt[x] += 1
            c = cnt[x]
            if c > best_c or (c == best_c and x < best_v):
                best_v = x
                best_c = c
        out.append(f"{best_v} {best_c}")
        for i in range(n):
            cnt[i] = 0
    sys.stdout.write("\n".join(out) + "\n")


main()
