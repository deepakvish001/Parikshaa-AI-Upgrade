import sys


def main():
    data = sys.stdin.buffer.read().split()
    t = int(data[0])
    pos = 1
    out = []
    for _ in range(t):
        n, k = int(data[pos]), int(data[pos + 1])
        pos += 2
        a = [int(v) for v in data[pos:pos + n]]
        pos += n
        # Night j is between day j and day j + 1 (0-based). It is a crash when a[j] >= 2 * a[j + 1].
        # A run of k + 1 days starting on day i covers the k nights i .. i + k - 1.
        cnt = 0  # crashes among the last k nights
        ans = 0
        for j in range(n - 1):
            if a[j] >= 2 * a[j + 1]:
                cnt += 1  # viz: crash
            if j >= k and a[j - k] >= 2 * a[j - k + 1]:
                cnt -= 1  # night j - k leaves the run
            if j >= k - 1:
                # the run covers nights j - k + 1 .. j, days j - k + 1 .. j + 1
                if cnt == 0:  # viz: run
                    ans += 1  # viz: calm
        out.append(str(ans))
    sys.stdout.write("\n".join(out) + "\n")


main()
