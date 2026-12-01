import sys

out = []


def main():
    data = sys.stdin.buffer.read().split()
    n, cap, level = int(data[0]), int(data[1]), int(data[2])
    events = []
    pos = 3
    for i in range(n):
        t, kind, v = int(data[pos]), data[pos + 1].decode(), int(data[pos + 2])
        pos += 3
        events.append((t, i, kind, v))
    # Rule 1: by time; on equal times, by the order in the log book (i).
    events.sort()
    spilled = 0
    for t, i, kind, v in events:
        if kind == "IN":
            level += v
            if level > cap:  # rule 2: the extra water spills
                spilled += level - cap
                level = cap
        else:
            level -= v
            if level < 0:  # rule 3: the tank only gives what it has
                level = 0
        out.append(str(level))                                                 # viz: event
    out.append(str(spilled))                                                   # viz: total
    sys.stdout.write("\n".join(out) + "\n")


main()
