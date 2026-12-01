import heapq
import sys

ACTIVE, SERVED, CANCELLED = 0, 1, 2

heap = []         # (-amount, id): the top is the largest amount, smaller id on a tie
state = [ACTIVE]  # state[id] for ids 1, 2, ...; index 0 is unused
active = 0        # number of orders that are neither served nor cancelled


def add_order(x):
    global active
    oid = len(state)
    state.append(ACTIVE)
    heapq.heappush(heap, (-x, oid))  # viz: add
    active += 1


def cancel_order(oid):
    global active
    if state[oid] == ACTIVE:
        # Lazy deletion: only mark it. Its heap entry stays and is thrown away later.
        state[oid] = CANCELLED
        active -= 1  # viz: cancel


def serve_next():
    global active
    # Throw away dead entries at the top until the top is a live order.
    while heap and state[heap[0][1]] != ACTIVE:
        dead = heapq.heappop(heap)  # viz: skip
    if not heap:
        return -1
    negamt, oid = heapq.heappop(heap)
    state[oid] = SERVED
    active -= 1  # viz: serve
    return oid


def active_count():
    return active


def main():
    data = sys.stdin.buffer.read().split()
    q = int(data[0])
    out = []
    pos = 1
    for _ in range(q):
        op = data[pos]
        pos += 1
        if op == b"a":
            add_order(int(data[pos]))
            pos += 1
        elif op == b"c":
            cancel_order(int(data[pos]))
            pos += 1
        elif op == b"s":
            oid = serve_next()
            out.append("EMPTY" if oid < 0 else str(oid))
        else:
            out.append(str(active_count()))
    sys.stdout.write("\n".join(out) + "\n")


main()
