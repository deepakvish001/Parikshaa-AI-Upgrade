import sys

HOLE = object()


def parse(text):
    stack = [[]]
    i = 0
    while i < len(text):
        c = text[i]
        if c == "[":
            stack.append([])
            i += 1
        elif c == "]":
            box = stack.pop()
            stack[-1].append(box)
            i += 1
        elif c == ",":
            i += 1
        else:
            j = i
            while text[j] not in ",]":
                j += 1
            word = text[i:j]
            if word == "_":
                stack[-1].append(HOLE)
            elif word.isalpha():
                stack[-1].append(word)
            else:
                stack[-1].append(int(word))
            i = j
    return stack[0][0]


def show(value):
    out = []
    todo = [("v", value)]
    while todo:
        kind, x = todo.pop()
        if kind == "s":
            out.append(x)
        elif x is HOLE:
            out.append("_")
        elif isinstance(x, list):
            out.append("[")
            todo.append(("s", "]"))
            for i in range(len(x) - 1, -1, -1):
                todo.append(("v", x[i]))
                if i:
                    todo.append(("s", ","))
        else:
            out.append(str(x))
    return "".join(out)


def flat(box, depth):
    result = []
    todo = [(x, depth) for x in reversed(box)]
    while todo:
        x, left = todo.pop()
        if x is HOLE:
            continue
        if isinstance(x, list) and left > 0:
            todo.extend((y, left - 1) for y in reversed(x))
        else:
            result.append(x)
    return result


def step(v, i, size):
    if isinstance(v, list):
        return v
    if isinstance(v, str):
        return [[v, i]]
    if v % 5 == 0:
        return []
    if v % 7 == 0:
        return [size]
    if v % 2 == 0:
        return [v, HOLE, i]
    return v


def main():
    lines = sys.stdin.read().split("\n")
    for line in lines[1:int(lines[0]) + 1]:
        parts = line.split()
        box = parse(parts[-1])
        if parts[0] == "flat":
            d = parts[1]
            depth = 1 if d == "-" else float("inf") if d == "inf" else int(d)
            result = flat(box, depth)
        else:
            mapped = [step(v, i, len(box)) for i, v in enumerate(box) if v is not HOLE]
            result = flat(mapped, 1)
        print(show(result), show(box))


main()
