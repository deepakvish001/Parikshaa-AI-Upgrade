import sys


# Wrong: forgets the NONE case, so a word with every letter prints an empty line.
def missing_letters(s):
    seen = [False] * 26
    for c in s:
        seen[ord(c) - ord("a")] = True
    return "".join(chr(ord("a") + i) for i in range(26) if not seen[i])


s = sys.stdin.read().split()[0]
print(missing_letters(s))
