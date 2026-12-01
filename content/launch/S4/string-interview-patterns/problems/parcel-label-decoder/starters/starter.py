import sys


def solve(s):
    # TODO: s is the encoded strip, made of <length>#<word> pieces. Return the list of words.
    return []


def main():
    s = sys.stdin.readline().rstrip("\n")
    words = solve(s)
    sys.stdout.write(str(len(words)) + "\n" + "".join(w + "\n" for w in words))


main()
