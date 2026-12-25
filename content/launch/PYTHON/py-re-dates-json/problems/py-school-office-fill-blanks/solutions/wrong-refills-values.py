import re
import sys

def fill(line, values):
    missing = 0

    def choose(m):
        nonlocal missing
        name, default = m.group(1), m.group(2)
        if name in values:
            return values[name]
        if default is not None:
            return default
        missing += 1
        return m.group(0)

    new = line
    for _ in range(3):
        missing = 0
        new = re.sub(r"\{([a-z]+)(?::([^{}]*))?\}", choose, new)
    return new, missing


def main():
    data = sys.stdin.read().split("\n")
    k, n = map(int, data[0].split())
    data += [""] * (k + n + 1)
    values = dict(data[1 + i].split("=", 1) for i in range(k))
    total = 0
    for i in range(n):
        new, missing = fill(data[1 + k + i], values)
        total += missing
        print(f"[{new}]")
    print(f"missing={total}")


main()
