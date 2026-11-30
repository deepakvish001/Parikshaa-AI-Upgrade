import sys

# Brute force: compare every character with every vowel and every consonant, in both cases.
s = sys.stdin.readline().rstrip("\r\n")
vowel_list = "aeiouAEIOU"
consonant_list = "bcdfghjklmnpqrstvwxyzBCDFGHJKLMNPQRSTVWXYZ"
v = 0
k = 0
for c in s:
    for x in vowel_list:
        if c == x:
            v += 1
    for x in consonant_list:
        if c == x:
            k += 1
print(v, k)
