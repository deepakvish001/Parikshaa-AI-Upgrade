import sys


def glass_use(q, kind, student):
    # kind[i] is 1 (take) or 2 (return), student[i] is who. Return (glasses, most).
    pile = []
    uses = []
    held = [0] * 100001
    for i in range(q):
        if kind[i] == 1:
            if not pile:
                pile.append(len(uses))
                uses.append(0)
            g = pile.pop()
            uses[g] += 1
            held[student[i]] = g  # viz: take
        else:
            pile.append(held[student[i]])  # viz: back
    takes = {}
    for i in range(q):
        if kind[i] == 1:
            takes[student[i]] = takes.get(student[i], 0) + 1
    return len(uses), max(takes.values())


def main():
    data = sys.stdin.read().split()
    q = int(data[0])
    kind = [int(x) for x in data[1::2]]
    student = [int(x) for x in data[2::2]]
    print(*glass_use(q, kind, student))


main()
