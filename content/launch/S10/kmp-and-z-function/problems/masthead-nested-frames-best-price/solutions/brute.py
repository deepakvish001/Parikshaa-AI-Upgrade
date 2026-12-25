import sys


def main():
    data = sys.stdin.read().split()
    s = data[0]
    v = [int(x) for x in data[1:]]
    best = []
    for length in range(1, len(s) + 1):
        word = s[:length]
        take = 0
        for short in range(1, length // 2 + 1):
            if word[:short] == word[length - short:]:
                take = max(take, best[short - 1])
        best.append(v[length - 1] + take)
    print(best[-1])


main()
