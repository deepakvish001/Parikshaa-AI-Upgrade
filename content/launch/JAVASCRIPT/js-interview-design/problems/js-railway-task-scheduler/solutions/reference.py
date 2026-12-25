import heapq
import sys


def main():
    rows = sys.stdin.read().split("\n")
    q = int(rows[0])
    heap = []
    live = {}
    clock = 0
    count = 0
    out = []

    def plan(name, delay, pri, extra):
        nonlocal count
        count += 1
        live[name] = count
        heapq.heappush(heap, (clock + delay, -pri, count, name, extra))

    def cancel(name):
        out.append(f"cancel {name} {'yes' if live.pop(name, None) is not None else 'no'}")

    for row in rows[1:q + 1]:
        w = row.split()
        if w[0] == "add":
            plan(w[1], int(w[2]), int(w[3]), w[4:])
        elif w[0] == "cancel":
            cancel(w[1])
        else:
            end = clock + int(w[1])
            while heap and heap[0][0] <= end:
                due, _, number, name, extra = heapq.heappop(heap)
                if live.get(name) != number:
                    continue
                del live[name]
                clock = due
                out.append(f"{name} {clock}")
                if extra and extra[0] == "spawn":
                    plan(extra[1], int(extra[2]), int(extra[3]), [])
                elif extra:
                    cancel(extra[1])
            clock = end
            out.append(f"now {clock}")
    print("\n".join(out))


main()
