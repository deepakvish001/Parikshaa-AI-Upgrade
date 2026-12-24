import sys


def main():
    s = sys.stdin.read().split()[0]
    best = [1] * len(s)
    for mask in range(1, 1 << len(s)):
        chosen = [i for i in range(len(s)) if mask >> i & 1]
        word = "".join(s[i] for i in chosen)
        if word == word[::-1]:
            for i in chosen:
                best[i] = max(best[i], len(chosen))
    print(*best)


main()
