import sys


def split_halves(nxt, head):
    slow = head
    fast = head
    # BUG: the second-middle loop. On an even order slow stops on the first player of the
    # SECOND half, so the first net gets n / 2 + 1 players and the second net one too few.
    while fast != 0 and nxt[fast] != 0:
        slow = nxt[slow]
        fast = nxt[nxt[fast]]
    second = nxt[slow]
    nxt[slow] = 0
    return second


def walk(val, nxt, cur):
    line = []
    while cur != 0:
        line.append(val[cur])
        cur = nxt[cur]
    return " ".join(map(str, line)) if line else "empty"


def main():
    data = sys.stdin.buffer.read().split()
    t = int(data[0])
    pos = 1
    out = []
    for _ in range(t):
        n, head = int(data[pos]), int(data[pos + 1])
        pos += 2
        val = [0] + [int(x) for x in data[pos:pos + n]]
        pos += n
        nxt = [0] + [int(x) for x in data[pos:pos + n]]
        pos += n
        second = split_halves(nxt, head)
        out.append(walk(val, nxt, head))
        out.append(walk(val, nxt, second))
    sys.stdout.write("\n".join(out) + "\n")


main()
