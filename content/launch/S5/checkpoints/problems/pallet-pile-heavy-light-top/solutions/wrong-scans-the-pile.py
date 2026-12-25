import sys


def main():
    data = sys.stdin.read().split()
    pile, out, at = [], [], 1
    for _ in range(int(data[0])):
        op = data[at]
        at += 1
        if op == "put":
            pile.append(int(data[at]))
            at += 1
        elif not pile:
            out.append(-1)
        elif op == "top":
            out.append(pile.pop())
        else:
            best = 0
            for i in range(1, len(pile)):
                if op == "heavy":
                    if pile[i] >= pile[best]:
                        best = i
                elif pile[i] < pile[best]:
                    best = i
            out.append(pile.pop(best))
    print(*out)


main()
