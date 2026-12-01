import sys


def split_halves(nxt, head):
    # nxt[i] is the player after player i (0 = none); players are 1..n.
    # Cuts the order after the first half (which gets the extra player when n is odd)
    # and returns the first player of the second half (0 if it is empty).
    slow = head
    fast = head  # viz: start
    # First-middle loop: slow stops on the LAST player of the first half.
    while nxt[fast] != 0 and nxt[nxt[fast]] != 0:
        slow = nxt[slow]
        fast = nxt[nxt[fast]]  # viz: move
    second = nxt[slow]
    nxt[slow] = 0  # viz: cut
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
        val = [0] * (n + 1)
        nxt = [0] * (n + 1)
        for i in range(1, n + 1):
            val[i] = int(data[pos + i - 1])
        pos += n
        for i in range(1, n + 1):
            nxt[i] = int(data[pos + i - 1])
        pos += n
        second = split_halves(nxt, head)
        out.append(walk(val, nxt, head))
        out.append(walk(val, nxt, second))
    sys.stdout.write("\n".join(out) + "\n")


main()
