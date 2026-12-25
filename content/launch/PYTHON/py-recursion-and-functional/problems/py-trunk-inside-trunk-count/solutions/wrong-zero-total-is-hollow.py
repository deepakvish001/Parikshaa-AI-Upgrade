import sys


def walk(box, level):
    score, deepest, hollow, found = 0, level, 0, False
    for item in box:
        if isinstance(item, list):
            s, d, h, f = walk(item, level + 1)
            score += s
            deepest = max(deepest, d)
            hollow += h
            found = found or f
        else:
            score += item * level
            found = True
    if score == 0:
        hollow += 1
    return score, deepest, hollow, found


def weigh(box):
    score, deepest, hollow, _ = walk(box, 1)
    return score, deepest, hollow


def main():
    root = None
    stack = []
    for t in sys.stdin.read().split():
        if t == "[":
            inner = []
            if stack:
                stack[-1].append(inner)
            else:
                root = inner
            stack.append(inner)
        elif t == "]":
            stack.pop()
        else:
            stack[-1].append(int(t))
    print(*weigh(root))


main()
