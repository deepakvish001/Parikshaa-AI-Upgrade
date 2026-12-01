import sys


# Wrong: vip never sets the tail. When a VIP comes to an EMPTY line, head is set but
# tail stays 0. join decides "the line is empty" by looking at the tail, so the next
# join makes its node the head and the VIP is cut out of the line.
def main():
    data = sys.stdin.buffer.read().split()
    t = int(data[0])
    pos = 1
    out = []
    for _ in range(t):
        q = int(data[pos])
        pos += 1
        val = [0]
        nxt = [0]
        head = tail = 0
        for _ in range(q):
            op = data[pos]
            if op == b"join":
                node = len(val)
                val.append(int(data[pos + 1]))
                nxt.append(0)
                if tail == 0:
                    head = node
                else:
                    nxt[tail] = node
                tail = node
                pos += 2
            elif op == b"vip":
                node = len(val)
                val.append(int(data[pos + 1]))
                nxt.append(head)
                head = node
                pos += 2
            else:
                if head == 0:
                    out.append("empty")
                else:
                    out.append(str(val[head]))
                    head = nxt[head]
                    if head == 0:
                        tail = 0
                pos += 1
        line = []
        cur = head
        while cur != 0:
            line.append(val[cur])
            cur = nxt[cur]
        out.append(" ".join(map(str, line)) if line else "empty")
    sys.stdout.write("\n".join(out) + "\n")


main()
