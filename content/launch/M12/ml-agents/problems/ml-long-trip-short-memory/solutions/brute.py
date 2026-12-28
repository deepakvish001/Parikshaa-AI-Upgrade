import sys


def one(tokens, link, m, budget, head, shrink):
    for p in range(1, m):
        if any(0 <= link[i] < p for i in range(p, m)):
            continue
        note = 0
        if p > 1:
            folded = sum(tokens[1:p])
            note = head
            while folded > 0:
                note += 1
                folded -= shrink
        size = tokens[0] + note + sum(tokens[p:m])
        if size <= budget:
            return p, note, size
    return -1, 0, 0


def main():
    data = [int(x) for x in sys.stdin.read().split()]
    at = 1
    for _ in range(data[0]):
        n, q, budget, head, shrink = data[at:at + 5]
        at += 5
        tokens = data[at:at + n]
        link = data[at + n:at + 2 * n]
        moments = data[at + 2 * n:at + 2 * n + q]
        at += 2 * n + q
        for m in moments:
            print(*one(tokens, link, m, budget, head, shrink))


main()
