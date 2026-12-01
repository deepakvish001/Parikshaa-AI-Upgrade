import sys


def middle_node(nxt, head):
    slow = head
    fast = head
    # BUG: this condition stops one round early. On an even queue fast stops on the
    # second-last student, so slow stops on the FIRST of the two middles, not the second.
    while nxt[fast] != 0 and nxt[nxt[fast]] != 0:
        slow = nxt[slow]
        fast = nxt[nxt[fast]]
    return slow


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
        out.append(str(val[middle_node(nxt, head)]))
    sys.stdout.write("\n".join(out) + "\n")


main()
