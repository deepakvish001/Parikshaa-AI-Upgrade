import sys


def kth_value(start, k, val, nxt):
    # The start is person 1. Make at most k - 1 moves, but stop as soon as cur is 0 (null):
    # following an arrow out of 0 would mean reading a person who does not exist.
    cur = start
    steps = 0
    while steps < k - 1 and cur != 0:
        cur = nxt[cur]  # viz: move
        steps += 1
    ans = -1 if cur == 0 else val[cur]  # viz: answer
    return ans


def main():
    data = sys.stdin.buffer.read().split()
    n, q = int(data[0]), int(data[1])
    # Index 0 is the null student; real students are 1..n.
    val = [0] + [int(x) for x in data[2:2 + n]]
    nxt = [0] + [int(x) for x in data[2 + n:2 + 2 * n]]
    out = []
    pos = 2 + 2 * n
    for _ in range(q):
        s, k = int(data[pos]), int(data[pos + 1])
        pos += 2
        ans = kth_value(s, k, val, nxt)
        out.append("none" if ans == -1 else str(ans))
    sys.stdout.write("\n".join(out) + "\n")


main()
