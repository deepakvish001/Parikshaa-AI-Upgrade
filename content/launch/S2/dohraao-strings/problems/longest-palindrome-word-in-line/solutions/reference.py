import sys


def is_palindrome(w):
    # Two indices walk in from both ends; one mismatch is enough to say no.
    i = 0
    j = len(w) - 1
    while i < j:
        if w[i] != w[j]:
            return False
        i += 1
        j -= 1
    return True


def main():
    line = sys.stdin.read().split("\n")[0]
    words = line.split(" ")
    best = ""
    for k in range(len(words)):
        w = words[k]
        pal = is_palindrome(w)  # viz: check
        if pal and len(w) > len(best):
            best = w  # viz: best
    if best == "":
        print("NONE")
    else:
        print(best + " " + str(len(best)))


main()
