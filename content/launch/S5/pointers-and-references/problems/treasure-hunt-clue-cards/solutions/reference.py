import sys


def walk_chain(start, val, nxt):
    # Follow the arrows from start. Card 0 means "no next card" (null).
    seen = []
    cur = start  # viz: start
    while cur != 0:
        # cur is a real card here, so reading val[cur] and nxt[cur] is safe.
        seen.append(val[cur])  # viz: visit
        cur = nxt[cur]
    return seen


def main():
    data = sys.stdin.buffer.read().split()
    n, s = int(data[0]), int(data[1])
    # Index 0 is the null card: it is never read, it only keeps the cards at 1..n.
    val = [0] + [int(x) for x in data[2:2 + n]]
    nxt = [0] + [int(x) for x in data[2 + n:2 + 2 * n]]
    seen = walk_chain(s, val, nxt)
    sys.stdout.write(" ".join(map(str, seen)) + "\n")


main()
