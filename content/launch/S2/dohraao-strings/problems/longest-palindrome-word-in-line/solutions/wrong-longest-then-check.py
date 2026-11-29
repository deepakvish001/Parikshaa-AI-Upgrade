import sys

# Wrong: finds the longest word first and only then checks whether it is a palindrome. When the
# longest word is not a palindrome it prints NONE, even if a shorter palindrome is in the line.
line = sys.stdin.read().split("\n")[0]
words = line.split(" ")
longest = ""
for w in words:
    if len(w) > len(longest):
        longest = w
if longest == longest[::-1]:
    print(longest, len(longest))
else:
    print("NONE")
