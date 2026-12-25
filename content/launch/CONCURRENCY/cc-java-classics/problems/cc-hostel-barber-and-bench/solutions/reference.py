import sys


def main():
    data = sys.stdin.read().split()
    k, q = int(data[0]), int(data[1])
    at = 2
    chair = None
    bench = []
    served = 0
    out = []
    for _ in range(q):
        e = data[at]
        at += 1
        note = ""
        if e == "C":
            x = data[at]
            at += 1
            if chair is None:
                chair = x
            elif len(bench) < k:
                bench.append(x)
            else:
                note = f" full {x}"
        else:
            note = f" done {chair}"
            served += 1
            chair = bench.pop(0) if bench else None
        out.append(f"chair {chair if chair is not None else '-'}{note}")
    served += len(bench) + (chair is not None)
    out.append(f"served {served}")
    print("\n".join(out))


main()
