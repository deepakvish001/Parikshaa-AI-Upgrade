import sys


def main():
    data = sys.stdin.buffer.read().split()
    n, q = int(data[0]), int(data[1])
    # Shift both coordinates into 0..2 * 10^9, then use base W = 2 * 10^9 + 1 (1 more than the largest
    # shifted value), so every point gets its own number. The largest key is about 4 * 10^18 < 2^63.
    OFF = 10**9
    W = 2 * 10**9 + 1
    seen = set()
    pos = 2
    for _ in range(n):
        x, y = int(data[pos]), int(data[pos + 1])
        pos += 2
        key = (x + OFF) * W + (y + OFF)
        seen.add(key)  # viz: store
    out = []
    for _ in range(q):
        x, y = int(data[pos]), int(data[pos + 1])
        pos += 2
        key = (x + OFF) * W + (y + OFF)
        ans = "YES" if key in seen else "NO"
        out.append(ans)  # viz: ask
    sys.stdout.write("\n".join(out) + "\n")


main()
