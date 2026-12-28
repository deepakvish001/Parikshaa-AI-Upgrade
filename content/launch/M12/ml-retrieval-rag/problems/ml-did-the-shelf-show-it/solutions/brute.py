import sys


def main():
    data = [int(x) for x in sys.stdin.read().split()]
    at = 1
    for _ in range(data[0]):
        q, m, b, k = data[at:at + 4]
        at += 4
        shown = []
        for _ in range(q):
            shown.append(data[at:at + m])
            at += m
        found = early = 0.0
        used = 0
        for i in range(q):
            c = data[at]
            good = data[at + 1:at + 1 + c]
            at += 1 + c
            if c == 0:
                continue
            used += 1
            books = []
            for x in shown[i]:
                if x != -1 and x not in books:
                    books.append(x)
            found += len([x for x in books[:k] if x in good]) / c
            for place, x in enumerate(books):
                if x in good:
                    early += 1 / (place + 1)
                    break
        if used:
            found /= used
            early /= used
        print("%.6f %.6f" % (found, early))


main()
