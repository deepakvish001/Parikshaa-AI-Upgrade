import sys


def last_node(start, nxt):
    # Walk to the last station of the route: the one whose arrow is 0 (null).
    # Here we want to stop ON the last node, so the test is nxt[cur] != 0. start is never 0.
    cur = start
    while nxt[cur] != 0:
        cur = nxt[cur]
    tail = cur  # viz: tail
    return tail


def main():
    data = sys.stdin.buffer.read().split()
    t = int(data[0])
    pos = 1
    out = []
    for _ in range(t):
        n, x, y = int(data[pos]), int(data[pos + 1]), int(data[pos + 2])
        pos += 3
        # val[i] is the area code of station i; equal codes do NOT mean the same station.
        val = [0] + [int(v) for v in data[pos:pos + n]]
        pos += n
        nxt = [0] + [int(v) for v in data[pos:pos + n]]
        pos += n
        tx = last_node(x, nxt)
        ty = last_node(y, nxt)
        # Same node? Compare the station numbers (the identities), never val[tx] and val[ty].
        ans = "YES" if tx == ty else "NO"  # viz: compare
        out.append(ans)
    sys.stdout.write("\n".join(out) + "\n")


main()
