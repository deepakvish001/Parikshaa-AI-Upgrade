import sys


def make_copy(sheet, kind):
    if kind == "same":
        return sheet
    result = []
    for row in sheet:
        if kind == "outer":
            result.append(row)
        else:
            fresh = []
            for x in row:
                fresh.append(x)
            result.append(fresh)
    return result


def show(sheet):
    text = ""
    for row in sheet:
        text += "[" + ",".join(str(x) for x in row) + "]"
    return text


words = sys.stdin.read().split()
words.reverse()
n, kind, q = int(words.pop()), words.pop(), int(words.pop())
original = []
for _ in range(n):
    original.append([int(words.pop()) for _ in range(int(words.pop()))])
copy = make_copy(original, kind)
print("yes" if copy is original else "no")
print(sum(1 for a, b in zip(original, copy) if a is b))
for _ in range(q):
    target = original if words.pop() == "orig" else copy
    op = words.pop()
    if op == "row":
        target.append([int(words.pop())])
        continue
    i = int(words.pop()) - 1
    j = int(words.pop()) - 1 if op == "set" else 0
    v = int(words.pop())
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
