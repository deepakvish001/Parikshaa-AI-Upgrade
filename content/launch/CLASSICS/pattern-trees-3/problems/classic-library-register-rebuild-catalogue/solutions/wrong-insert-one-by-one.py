import sys


def main():
    data = sys.stdin.read().split()
    pre = [int(x) for x in data[1:]]
    left, right = {}, {}
    root = pre[0]
    for code in pre[1:]:
        at = root
        while True:
            side = left if code < at else right
            if at not in side:
                side[at] = code
                break
            at = side[at]
    written, closing = [], []
    stack = [(root, False)]
    while stack:
        card, done = stack.pop()
        if done:
            closing.append(card)
            continue
        written.append(card)
        stack.append((card, True))
        if card in right:
            stack.append((right[card], False))
        if card in left:
            stack.append((left[card], False))
    if written != pre:
        print(-1)
    else:
        print(*closing)


main()
