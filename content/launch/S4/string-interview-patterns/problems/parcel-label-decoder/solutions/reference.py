import sys


def main():
    s = sys.stdin.readline().rstrip("\n")
    n = len(s)
    words = []
    i = 0
    while i < n:
        # The length is the digits from i up to the first '#'. The length itself has no '#',
        # so this '#' is the separator, even if the word after it holds '#' too.
        j = i
        while s[j] != "#":
            j += 1
        length = int(s[i:j])  # viz: length
        # Take exactly `length` characters after the '#', whatever they are.
        word = s[j + 1:j + 1 + length]
        words.append(word)  # viz: word
        i = j + 1 + length
    sys.stdout.write(str(len(words)) + "\n" + "".join(w + "\n" for w in words))


main()
