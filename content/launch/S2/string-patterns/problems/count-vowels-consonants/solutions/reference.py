import sys


def is_vowel(c):
    # a, e, i, o, u, small or capital. 'y' is a consonant in this problem.
    return c.lower() in "aeiou"


def count_vowels(w):
    v = 0
    for c in w:
        if is_vowel(c):
            v += 1  # viz: vowel
    return v


def main():
    data = sys.stdin.buffer.read().split()
    t = int(data[0])
    out = []
    for k in range(t):
        w = data[1 + k].decode()
        v = count_vowels(w)
        out.append(str(v) + " " + str(len(w) - v))  # viz: print
    sys.stdout.write("\n".join(out) + "\n")


main()
