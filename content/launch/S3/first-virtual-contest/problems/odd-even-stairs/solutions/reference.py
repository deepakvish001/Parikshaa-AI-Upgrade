import sys

out = []


def main():
    data = sys.stdin.buffer.read().split()
    t = int(data[0])
    for tc in range(t):
        n, k = int(data[1 + 2 * tc]), int(data[2 + 2 * tc])
        # k jumps of 1 reach step k; each 3-jump instead of a 1-jump adds 2 more.
        extra = n - k                                                          # viz: extra
        ok = extra >= 0 and extra % 2 == 0 and extra // 2 <= k
        out.append("YES" if ok else "NO")                                      # viz: answer
    sys.stdout.write("\n".join(out) + "\n")


main()
