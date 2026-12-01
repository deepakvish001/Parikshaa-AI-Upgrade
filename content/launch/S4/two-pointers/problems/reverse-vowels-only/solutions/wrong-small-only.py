import sys

# Mistake: checks only the small vowels "aeiou". A capital vowel like 'A' or 'I' is treated as a
# consonant and stays where it is, so its partner swaps with the wrong letter.
data = sys.stdin.buffer.read().split()
n = int(data[0])
s = list(data[1].decode())
l, r = 0, n - 1
while l < r:
    if s[l] not in "aeiou":
        l += 1
    elif s[r] not in "aeiou":
        r -= 1
    else:
        s[l], s[r] = s[r], s[l]
        l += 1
        r -= 1
print("".join(s))
