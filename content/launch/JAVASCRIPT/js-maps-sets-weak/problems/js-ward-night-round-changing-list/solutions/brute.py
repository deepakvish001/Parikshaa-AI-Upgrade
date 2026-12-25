import sys

def main():
    lines = sys.stdin.read().split("\n")
    n, q = map(int, lines[0].split())
    entries = []
    stamp = 0
    for x in lines[1].split():
        stamp += 1
        entries.append((stamp, int(x)))
    orders = []
    for i in range(q):
        p, op, x = lines[2 + i].split()
        orders.append((int(p), op, int(x)))
    done = []
    seen = []
    last = 0
    while True:
        later = [e for e in entries if e[0] > last]
        if not later:
            break
        last, who = later[0]
        seen.append(who)
        if who in done:
            continue
        done.append(who)
        for p, op, x in orders:
            if p != who:
                continue
            there = any(e[1] == x for e in entries)
            if op in "DB" and there:
                entries = [e for e in entries if e[1] != x]
            if (op == "A" and not there) or (op == "B" and there):
                stamp += 1
                entries.append((stamp, x))
    print(" ".join(map(str, seen)) if seen else "none")
    print(" ".join(str(e[1]) for e in entries) if entries else "none")

main()
