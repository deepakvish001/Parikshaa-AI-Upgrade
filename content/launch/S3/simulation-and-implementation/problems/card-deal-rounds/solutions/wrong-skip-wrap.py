import sys

# WRONG: numbers the players from 1 and wraps with "turn % p + 1" for a normal card and
# "turn % p + 2" after a joker. That second formula can give p + 1, a seat that does not
# exist: the program crashes with an IndexError.
data = sys.stdin.buffer.read().split()
n, p = int(data[0]), int(data[1])
hands = [[] for _ in range(p + 1)]
turn = 1
for i in range(n):
    c = int(data[2 + i])
    hands[turn].append(c)
    turn = turn % p + 2 if c == 0 else turn % p + 1
sys.stdout.write("\n".join(" ".join(map(str, [len(h)] + h)) for h in hands[1:]) + "\n")
