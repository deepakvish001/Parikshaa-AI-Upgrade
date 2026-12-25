import sys


def earliest_start(n, p, q, d, role, l, r):
    # role[i] is "S" or "A"; slot i covers minutes l[i] up to, not including, r[i].
    events = []
    for i in range(n):
        s, a = (1, 0) if role[i] == "S" else (0, 1)
        events.append((l[i], s, a))
        events.append((r[i], -s, -a))
    events.sort()
    for start in sorted(l):
        surgeons = others = 0
        good = False
        for now, s, a in events:
            if now <= start:
                surgeons += s
                others += a
        good = surgeons >= p and others >= q
        for now, s, a in events:
            if start < now:
                if now >= start + d:
                    break
                surgeons += s
                others += a
                if surgeons < p or others < q:
                    good = False
        if good:
            return start
    surgeons = others = 0
    since = -1
    i = len(events)
    while i < len(events):
        now = events[i][0]
        while i < len(events) and events[i][0] == now:
            surgeons += events[i][1]
            others += events[i][2]
            i += 1
        ok = surgeons >= p and others >= q  # viz: look
        if ok and since < 0:
            since = now
        elif not ok and since >= 0:
            if now - since >= d:
                return since
            since = -1
    return -1


def main():
    data = sys.stdin.read().split()
    n, p, q, d = map(int, data[:4])
    role = data[4::3]
    l = [int(x) for x in data[5::3]]
    r = [int(x) for x in data[6::3]]
    print(earliest_start(n, p, q, d, role, l, r))


main()
