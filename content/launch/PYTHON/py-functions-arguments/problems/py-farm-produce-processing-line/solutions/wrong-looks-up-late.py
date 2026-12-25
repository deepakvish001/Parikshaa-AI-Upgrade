import sys


def add(value, *extra):
    return value + sum(extra)


def times(value, k):
    return value * k


def less(value, percent=10, keep=0):
    return max(keep, value - value * percent // 100)


def pack(value, size=10):
    return value - value % size


def make_registry():
    steps = {}

    def register(name, fn, *args, **kwargs):
        steps[name] = (fn, args, kwargs)

    def build(*names, limit=None):
        if any(name not in steps for name in names):
            return None
        chosen = [steps[name] for name in names]
        uses = 0

        def run(value):
            nonlocal uses
            uses += 1
            for fn, args, kwargs in [steps[name] for name in names]:
                value = fn(value, *args, **kwargs)
                if limit is not None:
                    value = min(value, limit)
            return value, uses

        return run

    return register, build


def main():
    ops = {"add": add, "times": times, "less": less, "pack": pack}
    farms = {"1": make_registry(), "2": make_registry()}
    lines = {}
    rows = sys.stdin.read().split("\n")
    for row in rows[1:int(rows[0]) + 1]:
        words = row.split()
        if words[0] == "reg":
            args = [int(w) for w in words[4:] if "=" not in w]
            kwargs = {w.split("=")[0]: int(w.split("=")[1]) for w in words[4:] if "=" in w}
            farms[words[1]][0](words[2], ops[words[3]], *args, **kwargs)
            print("ok")
        elif words[0] == "build":
            options = {} if words[3] == "-" else {"limit": int(words[3])}
            line = farms[words[1]][1](*words[4:], **options)
            lines[words[2]] = line
            print("unknown" if line is None else "built")
        else:
            line = lines.get(words[1])
            if line is None:
                print("no line")
            else:
                print(*line(int(words[2])))


main()
