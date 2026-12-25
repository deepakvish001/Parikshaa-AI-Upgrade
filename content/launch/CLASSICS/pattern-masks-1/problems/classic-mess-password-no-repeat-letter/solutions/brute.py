import sys


def main():
    data = sys.stdin.read().split()
    words = data[1:]
    best = 0

    def go(i, text):
        nonlocal best
        if i == len(words):
            if len(set(text)) == len(text):
                best = max(best, len(text))
            return
        go(i + 1, text)
        go(i + 1, text + words[i])

    go(0, "")
    print(best)


main()
