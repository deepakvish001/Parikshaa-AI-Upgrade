import sys


def shortest_streak(a, k):
    # BUG: the usual two-pointer window. It shrinks from the left while the sum is >= k, which is
    # right only when every value is positive. A loss day inside the window breaks it.
    best_len, best_start = -1, -1
    left = 0
    s = 0
    for r in range(len(a)):
        s += a[r]
        while left <= r and s >= k:
            if best_len == -1 or r - left + 1 < best_len:
                best_len, best_start = r - left + 1, left + 1
            s -= a[left]
            left += 1
    return best_len, best_start


def main():
    data = sys.stdin.buffer.read().split()
    t = int(data[0])
    pos = 1
    out = []
    for _ in range(t):
        n, k = int(data[pos]), int(data[pos + 1])
        pos += 2
        a = [int(x) for x in data[pos:pos + n]]
        pos += n
        length, start = shortest_streak(a, k)
        out.append("-1" if length == -1 else f"{length} {start}")
    sys.stdout.write("\n".join(out) + "\n")


main()
