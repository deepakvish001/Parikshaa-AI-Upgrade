import sys

MAXV = 10 ** 6
# 1 table for the whole input, made once. After each bus we set back to 0 only
# the cells this bus touched, so the work over all buses is the sum of n.
cnt = [0] * (MAXV + 1)
out = []


def main():
    data = sys.stdin.buffer.read().split()
    t = int(data[0])
    pos = 1
    for _ in range(t):
        n = int(data[pos])
        vals = data[pos + 1:pos + 1 + n]
        pos += 1 + n
        best_v = 0
        best_c = 0
        for tok in vals:
            x = int(tok)
            cnt[x] += 1
            c = cnt[x]                                                         # viz: count
            if c > best_c or (c == best_c and x < best_v):
                best_v = x
                best_c = c
        out.append(f"{best_v} {best_c}")                                       # viz: answer
        for tok in vals:
            x = int(tok)
            cnt[x] = 0                                                         # viz: reset
    sys.stdout.write("\n".join(out) + "\n")


main()
