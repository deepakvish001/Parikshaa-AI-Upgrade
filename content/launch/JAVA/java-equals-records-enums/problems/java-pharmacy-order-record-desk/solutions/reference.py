import sys
from collections import deque


def main():
    data = sys.stdin.read().split("\n")
    q = int(data[0])
    limit = {"ICU": 1000, "WARD": 600, "OPD": 300}
    queues = {name: deque() for name in ("ICU", "WARD", "OPD")}
    waiting = set()
    out = []
    for line in data[1:q + 1]:
        p = line.split()
        if p[0] == "s":
            patient, dept = int(p[1]), p[2]
            doses = tuple(int(x) for x in p[4:])
            if patient < 1 or not doses or min(doses) < 1 or max(doses) > 500 or sum(doses) > limit[dept]:
                out.append("BAD")
            elif (patient, dept, doses) in waiting:
                out.append("DUP")
            else:
                waiting.add((patient, dept, doses))
                queues[dept].append((patient, dept, doses))
                out.append("OK")
            continue
        for name in ("ICU", "WARD", "OPD"):
            if queues[name]:
                order = queues[name][0]
                out.append(f"{name} {order[0]} {sum(order[2])}")
                if p[0] == "serve":
                    queues[name].popleft()
                    waiting.remove(order)
                break
        else:
            out.append("NONE")
    print("\n".join(out))


main()
