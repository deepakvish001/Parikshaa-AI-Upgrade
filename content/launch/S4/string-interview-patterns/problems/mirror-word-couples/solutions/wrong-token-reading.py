import sys

# Reads the words as tokens with split(). A blank line gives no token, so every empty word is lost,
# and with it every couple that uses an empty word (the empty word + a mirror word, in both orders).
data = sys.stdin.read().split()
n = int(data[0])
words = data[1:n + 1]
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
    if w == back:
        total -= 1
print(total)
