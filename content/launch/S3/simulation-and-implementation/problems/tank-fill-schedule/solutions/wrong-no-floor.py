import sys

# Bug: skips rule 3. It caps the level at C but never stops it at 0, so a big draw
# from a nearly empty tank leaves a negative level, and every later line is off.
def main():
    data = sys.stdin.buffer.read().split()
    n, cap, level = int(data[0]), int(data[1]), int(data[2])
    events = []
    for i in range(n):
        p = 3 + 3 * i
        events.append((int(data[p]), i, data[p + 1].decode(), int(data[p + 2])))
    events.sort()
    spilled = 0
    out = []
    for t, i, kind, v in events:
        if kind == "IN":
            level += v
            if level > cap:
                spilled += level - cap
                level = cap
        else:
            level -= v
        out.append(str(level))
    out.append(str(spilled))
    sys.stdout.write("\n".join(out) + "\n")


main()
