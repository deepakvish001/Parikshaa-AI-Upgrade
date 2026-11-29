# Reverses the text of the number, then reads it back as a number, which drops any zeros at the front.
import sys

text = sys.stdin.read().split()[0]
backwards = ""
for ch in text:
    backwards = ch + backwards
print(int(backwards))
