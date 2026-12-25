import sys


def main():
    lines = sys.stdin.read().split("\n")
    waiting = []
    out = []
    for turn in range(1, int(lines[0]) + 1):
        w = lines[turn].split()
        if w[0] == "ADD":
            if any(t[0] == int(w[1]) for t in waiting):
                out.append("DUPLICATE")
            else:
                waiting.append([int(w[1]), int(w[2]), int(w[3]), turn])
                out.append("OK")
        elif w[0] in ("CANCEL", "BOOST"):
            found = None
            for t in waiting:
                if t[0] == int(w[1]):
                    found = t
            if found is None:
                out.append("MISSING")
            elif w[0] == "CANCEL":
                waiting.remove(found)
                out.append("OK")
            else:
                found[2] += int(w[2])
                found[3] = turn
                out.append(str(found[2]))
        elif w[0] == "SERVE":
            if not waiting:
                out.append("EMPTY")
            else:
                best = waiting[0]
                for t in waiting:
                    if t[2] > best[2] or (t[2] == best[2] and t[3] < best[3]):
                        best = t
                waiting.remove(best)
                out.append(str(best[0]))
        else:
            keep = [t for t in waiting if t[1] != int(w[1])]
            out.append(str(len(waiting) - len(keep)))
            waiting = keep
    print("\n".join(out))


main()
