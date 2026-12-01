import sys

# The pile of peda boxes is a stack: the top is the box added last.
pile = []
cost = 0


def add_box(w):
    # Put box w on top. Handling one box costs 1.
    global cost
    pile.append(w)
    cost += 1  # viz: add


def sell_boxes(k):
    # Sell up to k boxes from the top. Only boxes that are really there are handled,
    # so the work is min(k, size), never k.
    global cost
    m = min(k, len(pile))
    for _ in range(m):
        pile.pop()
    cost += m  # viz: sell
    return m


def main():
    data = sys.stdin.buffer.read().split()
    q = int(data[0])
    pos = 1
    for _ in range(q):
        op, v = data[pos], int(data[pos + 1])
        pos += 2
        if op == b"add":
            add_box(v)
        else:
            sell_boxes(v)
    print(cost)
    print(pile[-1] if pile else "EMPTY")


main()
