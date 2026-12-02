import sys


def main():
    data = sys.stdin.buffer.read().split()
    t = int(data[0])
    pos = 1
    out = []
    for _ in range(t):
        n = int(data[pos])
        pos += 1
        p = [0] + [int(x) for x in data[pos:pos + n]]  # p[i]: who gets the comic from student i
        pos += n
        ans = [0] * (n + 1)  # 0 = not seen yet; it doubles as the "visited" mark
        for i in range(1, n + 1):
            if ans[i] == 0:
                length = 0  # viz: start
                j = i
                while True:
                    j = p[j]
                    length += 1  # viz: walk
                    if j == i:
                        break
                # every student on this loop gets the same answer
                j = i
                while ans[j] == 0:
                    ans[j] = length
                    j = p[j]
        out.append(" ".join(map(str, ans[1:])))
    sys.stdout.write("\n".join(out) + "\n")


main()
