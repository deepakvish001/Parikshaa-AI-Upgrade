import sys


def smallest_part(text, word):
    n, m = len(text), len(word)
    start, size = -1, n + 1
    i = 0
    while i < n:
        j = 0
        while i < n:
            if text[i] == word[j]:
                j += 1
                if j == m:
                    break
            i += 1
        if j < m:
            break
        end = i  # viz: found
        j = m - 1
        while True:
            if text[i] == word[j]:
                j -= 1
                if j < 0:
                    break
            i -= 1
        if end - i + 1 < size:  # viz: tight
            start, size = i, end - i + 1
        i += 1
    return text[start:start + size] if start >= 0 else "-"


def main():
    data = sys.stdin.read().split()
    print(smallest_part(data[0], data[1]))


main()
