import sys


def main():
    s, g = sys.stdin.read().split()
    g = int(g)
    total = 0
    for length in range(1, len(s) + 1):
        first = {}
        good = set()
        for i in range(len(s) - length + 1):
            phrase = s[i:i + length]
            if phrase not in first:
                first[phrase] = i
            elif i - first[phrase] >= length + g:
                good.add(phrase)
        if not good:
            break
        total += len(good)
    print(total)


main()
