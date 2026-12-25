import sys


def value(text, votes):
    stack = [[0, 0]]
    number, at = "", 0
    for i, ch in enumerate(text):
        if ch.isdigit():
            number += ch
            if i + 1 < len(text) and text[i + 1].isdigit():
                continue
            if i + 1 < len(text) and text[i + 1] == "(":
                continue
            stack[-1][1] += votes[at]
            at += 1
            number = ""
        elif ch == "(":
            stack.append([int(number), 0])
            number = ""
        elif ch == ")":
            need, yes = stack.pop()
            stack[-1][1] += 1 if yes >= need else 0
    return stack[0][1]


def main():
    text = sys.stdin.read().strip()
    start = []
    for i, ch in enumerate(text):
        if ch in "01" and (i == 0 or not text[i - 1].isdigit()):
            if i + 1 == len(text) or text[i + 1] in ",)":
                start.append(int(ch))
    m = len(start)
    now = value(text, start)
    good = []
    for mask in range(1 << m):
        votes = [start[i] ^ (mask >> i & 1) for i in range(m)]
        if value(text, votes) != now:
            good.append((bin(mask).count("1"), mask))
    print(now, min(good)[0])
    out = []
    for i in range(m):
        rest = [c for c, mask in good if not mask >> i & 1]
        out.append(min(rest) if rest else -1)
    print(*out)


main()
