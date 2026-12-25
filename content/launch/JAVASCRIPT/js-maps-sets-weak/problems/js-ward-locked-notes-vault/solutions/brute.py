import sys

def main():
    lines = sys.stdin.read().split("\n")
    n, q = map(int, lines[0].split())
    people = n
    records = []
    out = []
    for line in lines[1 + n:1 + n + q]:
        w = line.split()
        if w[0] == "copy":
            people += 1
            continue
        cmd, v, i = w[0], int(w[1]), int(w[2])
        pin = int(w[3])
        found = [r for r in records if r[0] == v and r[1] == i]
        if cmd == "admit":
            if found:
                out.append("ALREADY")
            else:
                records.append([v, i, pin, []])
                out.append("OK")
            continue
        if not found:
            out.append("UNKNOWN")
            continue
        r = found[0]
        if r[2] != pin:
            out.append("DENIED")
        elif cmd == "write":
            r[3].append(w[4])
            out.append("OK")
        elif cmd == "read":
            out.append("%d %s" % (len(r[3]), r[3][-1]) if r[3] else "EMPTY")
        elif cmd == "pin":
            r[2] = int(w[4])
            out.append("OK")
        elif cmd == "drop":
            records.remove(r)
            out.append(str(len(r[3])))
        else:
            if any(s[0] == 1 - v and s[1] == i for s in records):
                out.append("ALREADY")
            else:
                r[0] = 1 - v
                out.append("OK")
    out.append("open 0")
    print("\n".join(out))

main()
