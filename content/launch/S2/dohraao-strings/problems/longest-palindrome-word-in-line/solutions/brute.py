import sys

# Brute force: try every possible length from the longest word down to 1. For each length, scan the
# words from the left and stop at the first palindrome of exactly that length. The first hit is the answer.
line = sys.stdin.read().split("\n")[0]
words = line.split(" ")
longest = max(len(w) for w in words)
for target in range(longest, 0, -1):
    for w in words:
        if len(w) == target and w == w[::-1]:
            print(w, target)
            sys.exit(0)
print("NONE")
