import sys


def main():
    s = sys.stdin.read().split()[0]
    n = len(s)
    words = {s[i:j] for i in range(n) for j in range(i + 1, n + 1)}
    total = 0
    for word in words:
        copies = 0
        at = s.find(word)
        while at >= 0 and copies < 3:
            copies += 1
            at = s.find(word, at + len(word))
        if copies == 3:
            total += 1
    print(total)


main()
