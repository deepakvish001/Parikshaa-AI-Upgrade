import sys


def is_vowel(c):
    # Return True if the letter c is a, e, i, o or u, small or capital.
    # TODO: your code here
    return False


def count_vowels(w):
    # Return how many letters of w are vowels. Tip: use is_vowel.
    # TODO: your code here
    return 0


def main():
    data = sys.stdin.buffer.read().split()
    t = int(data[0])
    out = []
    for k in range(t):
        w = data[1 + k].decode()
        v = count_vowels(w)
        out.append(str(v) + " " + str(len(w) - v))
    sys.stdout.write("\n".join(out) + "\n")


main()
