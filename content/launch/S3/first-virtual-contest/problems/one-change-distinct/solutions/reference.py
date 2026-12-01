import sys

out = []


def main():
    data = sys.stdin.buffer.read().split()
    t = int(data[0])
    pos = 1
    for _ in range(t):
        n, m = int(data[pos]), int(data[pos + 1])
        a = [int(x) for x in data[pos + 2:pos + 2 + n]]
        pos += 2 + n
        d = len(set(a))                                                        # viz: distinct
        # 1 change adds a new design only if some design repeats (d < n)
        # and some design from 1 to m is missing from the tray (d < m).
        best = min(d + 1, n, m)
        out.append(str(best))                                                  # viz: answer
    sys.stdout.write("\n".join(out) + "\n")


main()
