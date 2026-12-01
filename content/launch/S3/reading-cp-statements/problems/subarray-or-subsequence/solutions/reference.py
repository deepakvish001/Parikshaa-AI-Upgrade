import sys

out = []


def main():
    data = sys.stdin.buffer.read().split()
    t = int(data[0])
    pos = 1
    for tc in range(t):
        n, m = int(data[pos]), int(data[pos + 1])
        a = [int(x) for x in data[pos + 2:pos + 2 + n]]
        b = [int(x) for x in data[pos + 2 + n:pos + 2 + n + m]]
        pos += 2 + n + m
        # 1. Subarray: try every start i; the sum of n is at most 5000, so (n - m + 1) * m is small.
        is_sub = False
        for i in range(n - m + 1):
            if a[i:i + m] == b:
                is_sub = True                                                  # viz: found
                break
        # 2. Subsequence: walk a once and take each code that is the next one b needs.
        j = 0
        if not is_sub:
            for x in a:
                if j < m and x == b[j]:
                    j += 1                                                     # viz: take
        if is_sub:
            ans = "SUBARRAY"
        elif j == m:
            ans = "SUBSEQUENCE"
        else:
            ans = "NEITHER"
        out.append(ans)                                                        # viz: verdict
    sys.stdout.write("\n".join(out) + "\n")


main()
