import sys


# Wrong: every new notice is linked at the END of the list (after a tail pointer),
# so the list keeps the pinned order. The newest notice must be on top, at the head.
def main():
    data = sys.stdin.buffer.read().split()
    t = int(data[0])
    pos = 1
    out = []
    for _ in range(t):
        n = int(data[pos])
        pos += 1
        val = [0]
        nxt = [0]
        head = tail = 0
        for i in range(n):
            node = len(val)
            val.append(int(data[pos + i]))
            nxt.append(0)
            if head == 0:
                head = node
            else:
                nxt[tail] = node
            tail = node
        pos += n
        line = []
        cur = head
        while cur != 0:
            line.append(val[cur])
            cur = nxt[cur]
        out.append(" ".join(map(str, line)))
    sys.stdout.write("\n".join(out) + "\n")


main()
