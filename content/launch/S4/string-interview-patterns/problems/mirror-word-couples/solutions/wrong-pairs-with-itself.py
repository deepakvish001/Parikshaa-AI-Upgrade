import sys

# Forgets that i != j: a word that is itself a mirror word finds ITSELF as its own partner
# (rest = "" and partner = reverse(w) = w), so every mirror word adds 1 couple too many.
lines = sys.stdin.read().split("\n")
n = int(lines[0])
words = [(lines[i] if i < len(lines) else "").strip("\r") for i in range(1, n + 1)]
count = {}
for w in words:
    count[w] = count.get(w, 0) + 1
total = 0
for w in words:
    L = len(w)
    back = w[::-1]
    for k in range(L + 1):
        rest = w[k:]
        if rest == rest[::-1]:
            total += count.get(back[L - k:], 0)
    for m in range(1, L + 1):
        head = w[:m]
        if head == head[::-1]:
            total += count.get(back[:L - m], 0)
print(total)
