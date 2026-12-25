import sys
import heapq


def pallet_pile(ops):
    # ops is a list of ("put", w), ("top",), ("heavy",), ("light",). Return the reports.
    weight = []
    gone = []
    stack, big, small = [], [], []
    out = []
    for op in ops:
        if op[0] == "put":
            i = len(weight)
            weight.append(op[1])
            gone.append(False)
            stack.append(i)
            heapq.heappush(big, (-op[1], -i))
            heapq.heappush(small, (op[1], i))
            continue
        while stack and gone[stack[-1]]:
            stack.pop()
        if not stack:
            out.append(-1)
            continue
        if op[0] == "top":
            i = stack.pop()
        elif op[0] == "heavy":
            while gone[-big[0][1]]:
                heapq.heappop(big)
            i = -heapq.heappop(big)[1]
        else:
            while gone[small[0][1]]:
                heapq.heappop(small)
            i = heapq.heappop(small)[1]
        gone[i] = True
        out.append(weight[i])  # viz: take
    return out


def main():
    data = sys.stdin.read().split()
    ops, at = [], 1
    for _ in range(int(data[0])):
        if data[at] == "put":
            ops.append(("put", int(data[at + 1])))
            at += 2
        else:
            ops.append((data[at],))
            at += 1
    print(*pallet_pile(ops))


main()
