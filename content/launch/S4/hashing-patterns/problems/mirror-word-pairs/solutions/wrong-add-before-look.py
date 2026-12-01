import sys

# Bug: adds slip j to the map before looking up its reverse. A palindrome then finds itself, so
# every palindrome slip adds 1 pair too many.
data = sys.stdin.read().split()
n = int(data[0])
seen = {}
pairs = 0
for w in data[1:1 + n]:
    seen[w] = seen.get(w, 0) + 1
    pairs += seen.get(w[::-1], 0)
print(pairs)
