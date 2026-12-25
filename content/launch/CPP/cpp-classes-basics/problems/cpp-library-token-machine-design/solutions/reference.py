import sys


def main():
    data = sys.stdin.read().split()
    limit = int(data[0])
    q = int(data[1])
    pos = 2
    queue = {}
    issued = 0
    front = 1
    out = []
    for _ in range(q):
        kind = data[pos]
        pos += 1
        if kind == "1":
            if len(queue) < limit:
                issued += 1
                queue[issued] = True
                out.append(issued)
            else:
                out.append(-1)
        elif kind == "2":
            if queue:
                while front not in queue:
                    front += 1
                first = front
                del queue[first]
                out.append(first)
            else:
                out.append(-1)
        elif kind == "3":
            t = int(data[pos])
            pos += 1
            out.append("OK" if queue.pop(t, False) else "NO")
        elif kind == "4":
            out.append(len(queue))
        else:
            t = int(data[pos])
            pos += 1
            out.append("YES" if t in queue else "NO")
    print(*out, sep="\n")


main()
