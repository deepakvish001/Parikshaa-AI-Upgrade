import sys


def main():
    data = sys.stdin.read().split()
    words = data[1:]
    best = [None]

    def go(left, strip):
        if not left:
            if best[0] is None or (len(strip), strip) < (len(best[0]), best[0]):
                best[0] = strip
            return
        for i in range(len(left)):
            word = left[i]
            joined = strip
            if word not in strip:
                k = min(len(word), len(strip))
                while k and strip[-k:] != word[:k]:
                    k -= 1
                joined = strip + word[k:]
            go(left[:i] + left[i + 1:], joined)

    go(words, "")
    print(best[0])


main()
