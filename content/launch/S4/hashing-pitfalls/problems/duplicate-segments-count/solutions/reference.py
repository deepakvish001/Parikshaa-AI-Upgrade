import sys


def main():
    data = sys.stdin.buffer.read().split()
    n = int(data[0])
    cnt = {}
    pairs = 0
    pos = 1
    for _ in range(n):
        x1, y1, x2, y2 = int(data[pos]), int(data[pos + 1]), int(data[pos + 2]), int(data[pos + 3])
        pos += 4
        p = (x1, y1)
        q = (x2, y2)
        # A segment has no direction: put the smaller endpoint first, so a segment and its reverse
        # get the same key.
        if q < p:
            p, q = q, p  # viz: flip
        key = (p, q)
        # The new segment makes 1 pair with every copy seen before it.
        c = cnt.get(key, 0)
        pairs += c  # viz: match
        cnt[key] = c + 1
    sys.stdout.write(f"{pairs}\n")


main()
