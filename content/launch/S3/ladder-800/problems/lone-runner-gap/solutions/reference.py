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
        best = min(a)                                                          # viz: best
        # lo and hi are only read when left > 0, so their start values never leak out.
        lo = hi = left = 0
        for x in a:
            if x != best:
                if left == 0 or x < lo:
                    lo = x
                if left == 0 or x > hi:
                    hi = x
                left += 1                                                      # viz: keep
        out.append(str(hi - lo) if left > 0 else "-1")                        # viz: answer
    sys.stdout.write("\n".join(out) + "\n")


main()
