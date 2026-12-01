import sys


def missing_letters(s):
    # seen[i] is True once the letter 'a' + i shows up in the word.
    seen = [False] * 26
    for c in s:
        seen[ord(c) - ord("a")] = True
    res = []
    for i in range(26):
        if not seen[i]:
            letter = chr(ord("a") + i)
            res.append(letter)  # viz: miss
    if not res:
        return "NONE"
    return "".join(res)


def main():
    data = sys.stdin.buffer.read().split()
    s = data[0].decode()
    sys.stdout.write(missing_letters(s) + "\n")


main()
