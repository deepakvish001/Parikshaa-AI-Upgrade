import sys

# Brute force: first find the biggest length, then walk the words again and take the first one of that length.
words = sys.stdin.readline().split()
top = max(len(w) for w in words)
for w in words:
    if len(w) == top:
        print(w, top)
        break
