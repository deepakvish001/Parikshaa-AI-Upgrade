import sys


def unpack(runs):
    out, value = [], 0
    for r in runs:
        for _ in range(r):
            out.append(value)
        value = 1 - value
    return out


def main():
    data = sys.stdin.read().split()
    at = 1
    for _ in range(int(data[0])):
        kind = data[at]
        x, y = int(data[at + 1]), int(data[at + 2])
        at += 3
        if kind == "E":
            seen = [int(data[at + r * y + c]) for c in range(y) for r in range(x)]
            at += x * y
            runs, value = [0], 0
            for v in seen:
                if v != value:
                    runs.append(0)
                    value = v
                runs[-1] += 1
            print(" ".join(map(str, runs)))
        elif kind == "D":
            n = int(data[at])
            flat = unpack([int(v) for v in data[at + 1:at + 1 + n]])
            at += 1 + n
            for r in range(x):
                print(" ".join(str(flat[c * x + r]) for c in range(y)))
        else:
            a = unpack([int(v) for v in data[at:at + x]])
            b = unpack([int(v) for v in data[at + x:at + x + y]])
            at += x + y
            both = sum(1 for p, q in zip(a, b) if p and q)
            some = sum(1 for p, q in zip(a, b) if p or q)
            print(sum(a), sum(b), both, "%.6f" % (both / some if some else 1.0))


main()
