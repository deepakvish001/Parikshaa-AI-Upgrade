import sys

# Plainly correct, with no splitting and no difference array: for every hall and every minute of
# the day, ask every event of that hall directly whether it covers the minute. An event from s to
# e covers m when s <= m <= e, or, if it crosses midnight (e < s), when m >= s or m <= e.
data = sys.stdin.read().split()
n = int(data[0])


def minute(t):
    hh, mm = t.split(":")
    return int(hh) * 60 + int(mm)


events = {}
for i in range(n):
    h = int(data[1 + 3 * i])
    events.setdefault(h, []).append((minute(data[2 + 3 * i]), minute(data[3 + 3 * i])))


def covers(s, e, m):
    if s <= e:
        return s <= m <= e
    return m >= s or m <= e


blocks = []
best = None
for h in sorted(events):
    count = [sum(1 for s, e in events[h] if covers(s, e, m)) for m in range(1440)]
    busy = sum(1 for c in count if c >= 1)
    if best is None or busy > best[1]:
        best = (h, busy)
    start = None
    for m in range(1441):
        clash = m < 1440 and count[m] >= 2
        if clash and start is None:
            start = m
        if not clash and start is not None:
            blocks.append((h, start, m - 1))
            start = None
fmt = lambda m: "%02d:%02d" % (m // 60, m % 60)
out = [str(len(blocks))] + [f"{h} {fmt(a)} {fmt(b)}" for h, a, b in blocks] + [f"{best[0]} {best[1]}"]
print("\n".join(out))
