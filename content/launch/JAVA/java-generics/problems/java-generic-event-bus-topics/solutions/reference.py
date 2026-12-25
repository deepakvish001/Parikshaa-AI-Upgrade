import sys


def main():
    import sys
    lines = sys.stdin.read().split("\n")
    s, q = map(int, lines[0].split())
    topics = {}
    made = 0
    out = []
    for i in range(1, q + 1):
        op, b, t, x = lines[i].split()
        members = topics.setdefault((b, t), [])
        if op == "sub":
            key = ("own", int(x))
            if key in members:
                out.append("no")
            else:
                members.append(key)
                out.append("yes")
        elif op == "unsub":
            key = ("own", int(x))
            if key in members:
                members.remove(key)
                out.append("yes")
            else:
                out.append("no")
        elif op in ("once", "relay"):
            made += 1
            members.append((op, int(x), made))
            out.append("ok")
        else:
            now = tuple(members)
            seen = [str(len(now))]
            for item in now:
                kind, stall = item[0], item[1]
                mark = {"own": "", "once": "!", "relay": "+"}[kind]
                seen.append(f"{mark}{stall}={x}")
                if kind != "own":
                    members.remove(item)
                if kind == "relay" and ("own", stall) not in members:
                    members.append(("own", stall))
            out.append(" ".join(seen))
    print("\n".join(out))


main()
