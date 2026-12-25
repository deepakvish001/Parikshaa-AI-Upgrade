import sys


def make_copy(sheet, kind):
    if kind == "same":
        return sheet
    if kind == "outer":
        return [list(row) for row in sheet]
    return [list(row) for row in sheet]


def show(sheet):
    return "".join("[" + ",".join(map(str, row)) + "]" for row in sheet)


def main():
    words = iter(sys.stdin.read().split())
    n, kind, q = int(next(words)), next(words), int(next(words))
    original = [[int(next(words)) for _ in range(int(next(words)))] for _ in range(n)]
    copy = make_copy(original, kind)
    print("yes" if copy is original else "no")
    print(sum(a is b for a, b in zip(original, copy)))
    for _ in range(q):
        target = original if next(words) == "orig" else copy
        op = next(words)
        if op == "row":
            target.append([int(next(words))])
            continue
        i = int(next(words)) - 1
        j = int(next(words)) - 1 if op == "set" else 0
        v = int(next(words))
        if not 0 <= i < len(target):
            continue
        if op == "add":
            target[i].append(v)
        elif op == "swap":
            target[i] = [v]
        elif 0 <= j < len(target[i]):
            target[i][j] = v
    print(show(original))
    print(show(copy))


main()
