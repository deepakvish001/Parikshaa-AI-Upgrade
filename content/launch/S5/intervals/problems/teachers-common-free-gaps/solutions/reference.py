import sys


def free_windows(day_start, day_end, busy):
    # busy: every busy period [l, r) of every teacher, in one list. Who is busy does not matter:
    # a minute is free for the meeting only if NO teacher is busy then.
    busy.sort()
    res = []
    cur = day_start  # every minute in [day_start, cur) is already known to be busy
    for l, r in busy:
        if l > cur and cur < day_end:
            # Nobody is busy during [cur, l): a free window (cut at the end of the day).
            res.append((cur, min(l, day_end)))  # viz: gap
        cur = max(cur, r)  # viz: busy
    if cur < day_end:
        res.append((cur, day_end))
    return res


def main():
    data = sys.stdin.buffer.read().split()
    t = int(data[0])
    pos = 1
    out = []
    for _ in range(t):
        k, day_start, day_end = int(data[pos]), int(data[pos + 1]), int(data[pos + 2])
        pos += 3
        busy = []
        for _ in range(k):
            c = int(data[pos])
            pos += 1
            for _ in range(c):
                busy.append((int(data[pos]), int(data[pos + 1])))
                pos += 2
        res = free_windows(day_start, day_end, busy)
        out.append(str(len(res)))
        for a, b in res:
            out.append(f"{a} {b}")
    sys.stdout.write("\n".join(out) + "\n")


main()
