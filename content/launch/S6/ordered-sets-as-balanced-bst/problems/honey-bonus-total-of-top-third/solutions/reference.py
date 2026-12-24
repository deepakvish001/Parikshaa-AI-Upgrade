import sys
from bisect import bisect_left, insort


def top_third(changes):
    # changes is a list of (word, v). Return the bonus total after each change.
    top = []
    rest = []
    total = 0
    answers = []
    for word, v in changes:
        if word == "add":
            if top and v > top[0]:
                insort(top, v)
                total += v
            else:
                insort(rest, v)
        elif top and v >= top[0]:
            top.pop(bisect_left(top, v))
            total -= v
        else:
            rest.pop(bisect_left(rest, v))
        need = (len(top) + len(rest) + 2) // 3
        while len(top) < need:
            w = rest.pop()
            insort(top, w)
            total += w
        while len(top) > need:
            w = top.pop(0)
            insort(rest, w)
            total -= w
        answers.append(total)  # viz: total
    return answers


def main():
    data = sys.stdin.read().split()
    changes = [(data[i], int(data[i + 1])) for i in range(1, len(data), 2)]
    for total in top_third(changes):
        print(total)


main()
