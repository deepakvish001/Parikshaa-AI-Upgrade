import sys

# Wrong: treats y and Y as vowels too, so "yaar" loses its y and the count is too big.
tweet = sys.stdin.read().split("\n")[0]
kept = []
removed = 0
for c in tweet:
    if c in "aeiouyAEIOUY":
        removed += 1
    else:
        kept.append(c)
print("".join(kept))
print(removed)
