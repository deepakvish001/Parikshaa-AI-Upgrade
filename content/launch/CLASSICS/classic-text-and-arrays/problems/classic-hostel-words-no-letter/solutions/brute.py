import sys


def main():
    words = sys.stdin.read().split()[1:]
    sets = [set(w) for w in words]
    best = 0
    for i in range(len(words)):
        for j in range(i + 1, len(words)):
            if not sets[i] & sets[j]:
                best = max(best, len(words[i]) * len(words[j]))
    print(best)


main()
