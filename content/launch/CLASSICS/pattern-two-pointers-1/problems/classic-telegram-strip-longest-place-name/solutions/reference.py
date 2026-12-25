import sys


def longest_name(s, words):
    best = ""
    for k, w in enumerate(words):
        j = 0
        for ch in s:
            if j < len(w) and w[j] == ch:
                j += 1
        if j == len(w) and (len(w) > len(best) or (len(w) == len(best) and w < best)):  # viz: judge
            best = w
    return best or "-"


def main():
    data = sys.stdin.read().split()
    s = data[0]
    words = data[2:]
    print(longest_name(s, words))


main()
