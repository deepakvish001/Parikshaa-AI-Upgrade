import sys


def main():
    import sys
    t = sys.stdin.read().split()
    score = 0
    print("run undo boost best")
    for i in range(int(t[0])):
        name, x = t[1 + 2 * i], int(t[2 + 2 * i])
        if name == "run":
            score = min(1000000, score + x)
        elif name == "undo":
            score = max(0, score - x)
        elif name == "boost":
            score = min(1000000, score * x)
        elif name == "best":
            score = max(x, score)
        else:
            print("?")
            continue
        print(score)


main()
