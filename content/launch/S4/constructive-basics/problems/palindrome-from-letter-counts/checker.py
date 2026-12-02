import re
import sys

# Run as: checker.py input expected output. Exit 0 accepts, exit 1 rejects.
# For every test the checker decides from the 26 counts whether a palindrome exists: exactly when
# at most 1 count is odd. If none exists, the output must be -1. Otherwise any word is accepted
# that has only letters a..z, uses letter i exactly c[i] times, and reads the same from both ends.
# The output is read as whitespace-separated tokens, 1 per test; extra or missing tokens reject.
WORD = re.compile(r"[a-z]+")


def reject(message):
    print(message)
    sys.exit(1)


def main():
    try:
        data = open(sys.argv[1]).read().split()
        got = open(sys.argv[3]).read().split()
    except Exception as e:
        reject(f"cannot read the files: {e}")
    t = int(data[0])
    if len(got) < t:
        reject(f"expected {t} answers, got {len(got)}")
    if len(got) > t:
        reject(f"expected {t} answers, got {len(got)}: extra output")
    for k in range(t):
        c = [int(x) for x in data[1 + 26 * k:27 + 26 * k]]
        exists = sum(1 for x in c if x % 2 == 1) <= 1
        tok = got[k]
        if tok == "-1":
            if exists:
                reject(f"test {k + 1}: printed -1, but a palindrome exists")
            continue
        if not exists:
            reject(f"test {k + 1}: 2 or more counts are odd, so the answer is -1")
        if not WORD.fullmatch(tok):
            reject(f"test {k + 1}: {tok[:25]!r} is not a word of letters a..z")
        if len(tok) != sum(c):
            reject(f"test {k + 1}: the word has {len(tok)} letters, not {sum(c)}")
        have = [0] * 26
        for ch in tok:
            have[ord(ch) - 97] += 1
        for i in range(26):
            if have[i] != c[i]:
                reject(f"test {k + 1}: letter {chr(97 + i)} is used {have[i]} times, not {c[i]}")
        if tok != tok[::-1]:
            reject(f"test {k + 1}: {tok[:25]!r} does not read the same from both ends")
    sys.exit(0)


main()
