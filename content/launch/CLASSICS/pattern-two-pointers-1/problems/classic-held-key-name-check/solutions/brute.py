import sys


def main():
    data = sys.stdin.read().split()
    word, typed = data[0], data[1]
    states = {0}
    for c in typed:
        nxt = set()
        for k in states:
            if k < len(word) and word[k] == c:
                nxt.add(k + 1)
            if k > 0 and word[k - 1] == c:
                nxt.add(k)
        states = nxt
    print("YES" if len(word) in states else "NO")


main()
