import sys

# Plainly correct: walk round the table 1 seat at a time. After a joker the dealer walks
# 1 extra seat, past the player who is skipped.
data = sys.stdin.read().split()
n, p = int(data[0]), int(data[1])
cards = list(map(int, data[2:2 + n]))
hands = {k: [] for k in range(1, p + 1)}
seat = 1
for c in cards:
    hands[seat].append(c)
    walks = 2 if c == 0 else 1
    for _ in range(walks):
        seat = seat + 1 if seat < p else 1
print("\n".join(" ".join(map(str, [len(hands[k])] + hands[k])) for k in range(1, p + 1)))
