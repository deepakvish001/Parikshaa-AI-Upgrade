import sys

# Bug: finds the longest length L correctly, then counts the stretches of length L in a second
# pass with range(n - L). The starts go from 0 to n - L, so that range misses the last stretch.


def main():
    data = sys.stdin.buffer.read().split()
    t = int(data[0])
    pos = 1
    res = []
    for _ in range(t):
        n, B = int(data[pos]), int(data[pos + 1])
        a = list(map(int, data[pos + 2:pos + 2 + n]))
        pos += 2 + n
        left, s, best = 0, 0, 0
        for right in range(n):
            s += a[right]
            while s > B:
                s -= a[left]
                left += 1
            best = max(best, right - left + 1)
        cnt = 0
        if best > 0:
            w = sum(a[:best])
            for i in range(n - best):
                if w <= B:
                    cnt += 1
                w += a[i + best] - a[i]
        res.append(f"{best} {cnt}")
    sys.stdout.write("\n".join(res) + "\n")


main()
