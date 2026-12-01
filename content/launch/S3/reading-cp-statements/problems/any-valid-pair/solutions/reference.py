import sys

out = []


def main():
    data = sys.stdin.buffer.read().split()
    t = int(data[0])
    pos = 1
    for _ in range(t):
        n = int(data[pos])
        x = int(data[pos + 1])
        a = data[pos + 2:pos + 2 + n]
        pos += 2 + n  # the whole test is consumed, even if we stop early below
        seen = {}  # value -> the first index (from 1) where it appeared
        i = 0  # 0 means: no pair found yet
        ans = "-1"
        for j in range(1, n + 1):
            v = int(a[j - 1])
            need = x - v                                                       # viz: look
            if need in seen:
                i = seen[need]  # i < j, because seen only holds earlier indices
                ans = f"{i} {j}"                                               # viz: found
                break
            if v not in seen:
                seen[v] = j
        out.append(ans)                                                        # viz: answer
    sys.stdout.write("\n".join(out) + "\n")


main()
