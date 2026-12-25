import sys


def main():
    data = sys.stdin.read().split()
    k = int(data[1])
    s = data[2]
    stack = []
    pairs = []
    lone = 0
    for i, c in enumerate(s):
        if c == "(":
            stack.append(i)
        elif c == ")":
            if stack:
                pairs.append((stack.pop(), i))
            else:
                lone += 1
    lone += len(stack)
    opens = {a for a, b in pairs}
    closes = {b for a, b in pairs}
    depth = deep = 0
    for i, c in enumerate(s):
        if i in opens:
            depth += 1
            if depth > k:
                deep += 1
        elif i in closes:
            depth -= 1
    print(lone + 2 * deep)


main()
