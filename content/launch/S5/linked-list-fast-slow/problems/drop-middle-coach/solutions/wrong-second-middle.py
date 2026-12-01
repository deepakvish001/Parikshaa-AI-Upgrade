import sys


def delete_middle(nxt, head):
    dummy = len(nxt) - 1
    nxt[dummy] = head
    prev = dummy
    slow = head
    fast = head
    # BUG: this is the second-middle loop. On an even rake slow stops on the SECOND middle,
    # so the coach after the one the yard wants is removed.
    while fast != 0 and nxt[fast] != 0:
        prev = slow
        slow = nxt[slow]
        fast = nxt[nxt[fast]]
    nxt[prev] = nxt[slow]
    return nxt[dummy]


def main():
    data = sys.stdin.buffer.read().split()
    t = int(data[0])
    pos = 1
    out = []
    for _ in range(t):
        n, head = int(data[pos]), int(data[pos + 1])
        pos += 2
        val = [0] + [int(x) for x in data[pos:pos + n]] + [0]
        pos += n
        nxt = [0] + [int(x) for x in data[pos:pos + n]] + [0]
        pos += n
        head = delete_middle(nxt, head)
        line = []
        cur = head
        while cur != 0:
            line.append(val[cur])
            cur = nxt[cur]
        out.append(" ".join(map(str, line)) if line else "empty")
    sys.stdout.write("\n".join(out) + "\n")


main()
