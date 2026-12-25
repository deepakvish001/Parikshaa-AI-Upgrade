import sys


def main():
    data = iter(sys.stdin.read().split())
    qty = {}
    trials = []  # for each open trial: medicine -> value before the trial
    out = []
    for _ in range(int(next(data))):
        op = next(data)
        if op in ("set", "remove"):
            med = int(next(data))
            value = int(next(data)) if op == "set" else None
            if trials:
                trials[-1].setdefault(med, qty.get(med))
            if value is None:
                qty.pop(med, None)
            else:
                qty[med] = value
        elif op == "get":
            out.append(qty.get(int(next(data)), -1))
        elif op == "stocked":
            out.append(len(qty))
        elif op == "begin":
            trials.append({})
        elif not trials:
            out.append(0)
        elif op == "rollback":
            for med, old in trials.pop().items():
                if old is None:
                    qty.pop(med, None)
                else:
                    qty[med] = old
            out.append(1)
        else:
            inner = trials.pop()
            if trials:
                for med, old in inner.items():
                    trials[-1].setdefault(med, old)
            out.append(1)
    print(*out, sep="\n")


main()
