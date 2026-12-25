import sys
from heapq import heappush, heappop


def main():
    lines = sys.stdin.read().split("\n")
    waiting, heap, done, out, number = {}, [], [], [], 0
    for line in lines[1:int(lines[0]) + 1]:
        p = line.split()
        op = p[0]
        if op in ("add", "change"):
            name, pri = p[1], int(p[2])
            if (op == "add") == (name in waiting):
                out.append("no")
                continue
            if op == "add":
                number += 1
                seq = number
            else:
                seq = waiting[name][1]
            waiting[name] = (-pri, seq)
            heappush(heap, (-pri, seq, name))
            out.append("yes")
        elif op == "cancel":
            out.append("yes" if waiting.pop(p[1], None) else "no")
        elif op == "run":
            while heap and waiting.get(heap[0][2]) != (heap[0][0], heap[0][1]):
                heappop(heap)
            if heap:
                name = heappop(heap)[2]
                del waiting[name]
                done.append(name)
                out.append(name)
            else:
                out.append("idle")
        elif op == "done":
            i = int(p[1])
            out.append(f"{len(done)} {done[i - 1] if i <= len(done) else '-'}")
        else:
            out.append("refused")
    print("\n".join(out))


main()
