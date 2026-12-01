import sys


# Wrong: the tail is set only for the first node and never moves after that.
# Every later node is linked after the FIRST node and replaces the one linked before it,
# so the list keeps only the first and the last student.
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
                tail = node
            else:
                nxt[tail] = node
        pos += n
        line = []
        cur = head
        while cur != 0:
            line.append(val[cur])
            cur = nxt[cur]
        out.append(str(len(line)))
        out.append(" ".join(map(str, line)))
    sys.stdout.write("\n".join(out) + "\n")


main()
