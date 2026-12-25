import sys


def show(items):
    return "[" + ",".join("_" if v is None else str(v) for v in items) + "]"


def main():
    lines = sys.stdin.read().split("\n")
    q = int(lines[0])
    for t in range(1, q + 1):
        parts = lines[t].split()
        kind = parts[0]
        at = 1
        acc = None
        given = kind in ("reduce", "undef")
        if kind == "reduce":
            acc = int(parts[1])
            at = 2
        size = int(parts[at])
        items = [None if s == "_" else int(s) for s in parts[at + 1:at + 1 + size]]
        filled = [(i, v) for i, v in enumerate(items) if v is not None]
        calls = 0
        if kind == "map":
            result = [None] * size
            for i, v in filled:
                result[i] = v * 10 + i + size * 1000
                calls += 1
            text = show(result)
        elif kind == "filter":
            kept = []
            for i, v in filled:
                calls += 1
                if (v + i) % 2 == 0 or v > size:
                    kept.append(v)
            text = show(kept)
        else:
            if not given:
                if not filled:
                    print("TypeError calls=0")
                    continue
                acc = filled[0][1]
                filled = filled[1:]
            for i, v in filled:
                before = 500 if acc is None else acc
                acc = (before * 3 + v + i * size) % 100003
                calls += 1
            text = "undefined" if acc is None else str(acc)
        print(f"{text} calls={calls}")


main()
