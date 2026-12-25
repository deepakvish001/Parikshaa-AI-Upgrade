import sys


def main():
    w = sys.stdin.read().split()
    cap, q = int(w[0]), int(w[1])
    items = []
    givers = []
    takers = 0
    closed = False
    at = 2
    for step in range(q + 1):
        cmd = "C" if step == q else w[at]
        at += 1
        done = []
        if cmd == "P":
            x = w[at]
            at += 1
            if closed:
                done.append("no " + x)
            elif takers:
                takers -= 1
                done += ["in " + x, "got " + x]
            elif len(items) < cap:
                items.append(x)
                done.append("in " + x)
            else:
                givers.append(x)
        elif cmd == "T":
            if items:
                done.append("got " + items.pop(0))
                if givers:
                    y = givers.pop(0)
                    items.append(y)
                    done.append("in " + y)
            elif closed:
                done.append("end")
            else:
                takers += 1
        else:
            closed = True
            done.append("closed")
            done += ["no " + y for y in givers]
            done += ["end"] * takers
            givers = []
            takers = 0
        print(", ".join(sorted(done)) if done else "waits", "|", len(items))


main()
