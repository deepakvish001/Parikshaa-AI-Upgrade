import sys


def main():
    lines = sys.stdin.read().split("\n")
    at = 1
    for _ in range(int(lines[0])):
        a, b, least, most, width = [int(x) for x in lines[at].split()]
        at += 1
        old = [lines[at + i].split()[1:] for i in range(a)]
        at += a
        new = [lines[at + i].split()[1:] for i in range(b)]
        at += b
        left = {}
        for review in old:
            for w in review:
                left[w] = left.get(w, 0) + 1
        chosen = []
        while left and len(chosen) < most:
            top = None
            for w in left:
                if top is None or left[w] > left[top] or (left[w] == left[top] and w < top):
                    top = w
            if left[top] < least:
                break
            chosen.append(top)
            del left[top]
        table, marks, real, strange = [], [], 0, 0
        for review in new:
            row, mark = [], []
            skip = max(0, len(review) - width)
            for i in range(width):
                if skip + i < len(review):
                    w = review[skip + i]
                    number = 1
                    if w in chosen:
                        number = chosen.index(w) + 2
                    else:
                        strange += 1
                    real += 1
                    row.append(number)
                    mark.append(1)
                else:
                    row.append(0)
                    mark.append(0)
            table.append(row)
            marks.append(mark)
        print("%d %.6f" % (len(chosen) + 2, strange / real if real else 0.0))
        for row in table + marks:
            print(*row)


main()
