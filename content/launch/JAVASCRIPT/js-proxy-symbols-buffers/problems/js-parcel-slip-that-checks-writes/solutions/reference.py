import sys


def main():
    it = iter(sys.stdin.read().split())
    f, q = int(next(it)), int(next(it))
    rules = {}
    slip = {}
    for _ in range(f):
        name = next(it)
        lo, hi, start = int(next(it)), int(next(it)), int(next(it))
        rules[name] = (lo, hi)
        slip[name] = start
    out = []
    for _ in range(q):
        op, name = next(it), next(it)
        if op == "get":
            out.append(str(slip[name]))
        elif op == "raw":
            slip[name] = int(next(it))
        elif op == "drop":
            out.append("TypeError")
        else:
            text = next(it)
            if name not in rules:
                out.append("ReferenceError")
                continue
            try:
                value = float(text)
            except ValueError:
                out.append("TypeError")
                continue
            if value != int(value):
                out.append("TypeError")
            elif not rules[name][0] <= value <= rules[name][1]:
                out.append("RangeError")
            else:
                slip[name] = int(value)
                out.append("ok")
    out.append(" ".join(f"{k}={v}" for k, v in slip.items()))
    print("\n".join(out))


main()
