import sys

VOWELS = set("aeiou")  # y is not a vowel here


def main():
    data = sys.stdin.read().split()
    s, k = data[0], int(data[1])
    n = len(s)
    # cnt = vowels in the current piece. (c in VOWELS) is True or False, which add as 1 or 0.
    cnt = 0
    for i in range(k):
        cnt += s[i] in VOWELS  # viz: build
    # The first piece starts at position 1 (1-based).
    best = cnt
    start = 1  # viz: first
    # Slide: letter i comes in, letter i - k leaves (0-based). The piece now starts at i - k + 2.
    for i in range(k, n):
        cnt += (s[i] in VOWELS) - (s[i - k] in VOWELS)  # viz: slide
        if cnt > best:  # strictly more: on a tie the earlier start stays
            best = cnt
            start = i - k + 2  # viz: better
    sys.stdout.write(f"{best} {start}\n")


main()
