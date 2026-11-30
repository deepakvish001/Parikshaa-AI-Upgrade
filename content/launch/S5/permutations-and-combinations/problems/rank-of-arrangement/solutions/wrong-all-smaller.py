import sys


# Wrong: at each position it counts every letter of the whole word that is smaller,
# not only the unused letters after it. Letters already placed are counted again,
# so the rank comes out too big.
def rank_of(word, fact):
    n = len(word)
    rank = 1
    for i in range(n):
        smaller = sum(1 for c in word if c < word[i])
        rank += smaller * fact[n - 1 - i]
    return rank


data = sys.stdin.buffer.read().split()
t = int(data[0])
fact = [1] * 21
for i in range(1, 21):
    fact[i] = fact[i - 1] * i
print("\n".join(str(rank_of(data[1 + q].decode(), fact)) for q in range(t)))
