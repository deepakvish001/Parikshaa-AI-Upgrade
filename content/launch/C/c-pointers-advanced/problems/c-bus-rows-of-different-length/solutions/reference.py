import sys


def main():
    it = iter(int(w) for w in sys.stdin.read().split())
    bus = []
    for _ in range(next(it)):
        bus.append([next(it) for _ in range(next(it))])
    for _ in range(next(it)):
        kind = next(it)
        arg = next(it)
        if kind == 3:
            print(sum(row[arg - 1] for row in bus if arg <= len(row)))
            continue
        value = next(it) if kind == 2 else None
        left = arg
        found = None
        for row in bus:
            if left <= len(row):
                found = row
                break
            left -= len(row)
        if found is None:
            print("none")
        elif kind == 1:
            print(found[left - 1])
        else:
            found[left - 1] = value
    for row in bus:
        print(len(row), *row)


main()
