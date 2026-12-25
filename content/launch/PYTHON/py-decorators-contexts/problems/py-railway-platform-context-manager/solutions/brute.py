import sys

lines = sys.stdin.read().split("\n")
n, q = map(int, lines[0].split())
slots = lines[1].split()
for line in lines[2:q + 2]:
    w = line.split()
    k = int(w[0])
    taken = []
    out = []
    end = "done" if w[-1] == "ok" else "failed"
    for i in range(k):
        p = int(w[1 + 2 * i])
        train = w[2 + 2 * i]
        if slots[p - 1] != "-":
            end = "refused"
            break
        slots[p - 1] = train
        taken.append(p)
        out.append("in %d %s" % (p, train))
        out.append("busy %d" % (n - slots.count("-")))
    while taken:
        p = taken.pop()
        out.append("out %d %s" % (p, slots[p - 1]))
        slots[p - 1] = "-"
    out.append(end)
    print(", ".join(out) + " | " + " ".join(slots))
