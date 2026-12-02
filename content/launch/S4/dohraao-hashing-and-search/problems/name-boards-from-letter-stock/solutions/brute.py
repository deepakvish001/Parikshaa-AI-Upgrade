import sys

# Plainly correct: first make the boards that need no blank at all (as many as the scarcest letter
# allows), then build 1 more board at a time, taking each letter from the stock and a blank when the
# stock has run out, until a board cannot be finished. Fast only while w is small.
data = sys.stdin.read().split()
name = data[0]
have = [int(x) for x in data[1:27]]
w = int(data[27])
need = [0] * 26
for ch in name:
    need[ord(ch) - 97] += 1
boards = min(have[c] // need[c] for c in range(26) if need[c])
for c in range(26):
    have[c] -= need[c] * boards
while True:
    lack = sum(max(0, need[c] - have[c]) for c in range(26))
    if lack > w:
        break
    w -= lack
    for c in range(26):
        have[c] = max(0, have[c] - need[c])
    boards += 1
print(boards)
