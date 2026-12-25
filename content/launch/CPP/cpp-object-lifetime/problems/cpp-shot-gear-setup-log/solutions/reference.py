import sys


def main():
    data = iter(sys.stdin.read().split())
    q = int(next(data))
    out = []
    store = []

    def build(x):
        for k in "LCM":
            out.append(f"+{k}{x}")
        out.append(f"ready {x}")

    def copy(x):
        for k in "LCM":
            out.append(f"*{k}{x}")

    def end(x):
        out.append(f"wrap {x}")
        for k in "MCL":
            out.append(f"-{k}{x}")

    for _ in range(q):
        t = next(data)
        if t == "1":
            x = next(data)
            build(x)
            out.append(f"action {x}")
            end(x)
        elif t == "2":
            x = next(data)
            build(x)
            end(x)
            out.append(f"after {x}")
        elif t == "3":
            x = next(data)
            build(x)
            copy(x)
            out.append(f"rehearse {x}")
            end(x)
            out.append(f"back {x}")
            end(x)
        elif t == "4":
            x = next(data)
            y = next(data)
            build(x)
            build(y)
            out.append(f"action {x} {y}")
            end(y)
            end(x)
        elif t == "5":
            x = next(data)
            store.append(x)
            out.append(f"+P{x}")
        else:
            out.append(f"onSet {len(store)}")
    while store:
        out.append(f"-P{store.pop()}")
    out.append("onSet 0")
    print("\n".join(out))


main()
