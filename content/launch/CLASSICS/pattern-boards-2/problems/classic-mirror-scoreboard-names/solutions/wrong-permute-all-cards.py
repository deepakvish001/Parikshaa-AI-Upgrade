import sys


def main():
    s = sys.stdin.read().strip()
    count = {}
    for ch in sorted(s):
        count[ch] = count.get(ch, 0) + 1
    word = []
    found = []

    def fill():
        if len(word) == len(s):
            if word == word[::-1]:
                found.append("".join(word))
            return
        for ch in count:
            if count[ch]:
                count[ch] -= 1
                word.append(ch)
                fill()
                word.pop()
                count[ch] += 1

    fill()
    print("\n".join(found) if found else "none")


main()
