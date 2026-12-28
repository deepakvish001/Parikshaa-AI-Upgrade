import sys


def cut(word, table):
    going = True
    while going:
        going = False
        for left, right, made in table:
            places = [i for i in range(len(word) - 1) if word[i] == left and word[i + 1] == right]
            if places:
                used = -1
                out = []
                for i, x in enumerate(word):
                    if i == used:
                        continue
                    if i in places:
                        out.append(made)
                        used = i + 1
                    else:
                        out.append(x)
                word = out
                going = True
                break
    return word


def main():
    data = [int(x) for x in sys.stdin.read().split()]
    at = 1
    for _ in range(data[0]):
        m, w = data[at], data[at + 1]
        at += 2
        table = [data[at + 3 * i:at + 3 * i + 3] for i in range(m)]
        at += 3 * m
        for _ in range(w):
            size = data[at]
            print(*cut(data[at + 1:at + 1 + size], table))
            at += 1 + size


main()
