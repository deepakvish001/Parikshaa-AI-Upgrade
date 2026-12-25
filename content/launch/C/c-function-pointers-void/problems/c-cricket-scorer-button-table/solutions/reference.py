import sys


def main():
    words = sys.stdin.read().split()
    q = int(words[0])
    cap = 10 ** 6
    table = {
        "run": lambda s, x: min(s + x, cap),
        "undo": lambda s, x: max(s - x, 0),
        "boost": lambda s, x: min(s * x, cap),
        "best": lambda s, x: max(s, x),
    }
    print(*table)
    score = 0
    for i in range(q):
        name = words[2 * i + 1]
        x = int(words[2 * i + 2])
        if name in table:
            score = table[name](score, x)
            print(score)
        else:
            print("?")


main()
