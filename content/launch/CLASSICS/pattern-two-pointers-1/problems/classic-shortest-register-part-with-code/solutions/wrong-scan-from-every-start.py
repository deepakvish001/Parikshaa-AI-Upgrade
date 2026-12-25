import sys


def main():
    data = sys.stdin.read().split()
    text, word = data[0], data[1]
    n, m = len(text), len(word)
    best = None
    for start in range(n):
        j = 0
        i = start
        while i < n and j < m:
            if text[i] == word[j]:
                j += 1
            i += 1
        if j == m and (best is None or i - start < len(best)):
            best = text[start:i]
    print(best or "-")


main()
