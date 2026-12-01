# Args: seed stocklen t postlen [mode]. Prints one test: a stock line, t, and t posters of about postlen chars.
# The total poster length is cut at 500000 characters.
# Modes: random (default), enough (posters taken from the stock letters: always YES),
#        edge (taken from the stock, then sometimes one or two letters more), short (stock has few kinds
#        of letters), repeat (posters repeat one letter many times).
import random
import sys

args = sys.stdin.readline().split()
seed, stocklen, t, postlen = map(int, args[:4])
mode = args[4] if len(args) > 4 else "random"
rng = random.Random(seed)
alpha = "abcdefghijklmnopqrstuvwxyz"
if mode == "short":
    kinds = rng.sample(alpha, 5)
    stock = "".join(rng.choice(kinds) for _ in range(stocklen))
else:
    stock = "".join(rng.choice(alpha) for _ in range(stocklen))


def with_spaces(letters):
    # Put single spaces between groups of 1..8 letters.
    out, i = [], 0
    while i < len(letters):
        k = rng.randint(1, 8)
        out.append("".join(letters[i:i + k]))
        i += k
    return " ".join(out)


stock_list = list(stock)
posters = []
budget = 500000
for _ in range(t):
    L = rng.randint(max(1, postlen // 2), postlen)
    if mode in ("enough", "edge"):
        letters = rng.sample(stock_list, min(L, len(stock_list)))
        if mode == "edge" and rng.random() < 0.6:
            letters += [rng.choice(alpha) for _ in range(rng.randint(1, 2))]
            rng.shuffle(letters)
    elif mode == "repeat":
        c = rng.choice(alpha)
        letters = [c if rng.random() < 0.8 else rng.choice(alpha) for _ in range(L)]
    else:
        letters = [rng.choice(alpha) for _ in range(L)]
    p = with_spaces(letters)
    if len(p) > 200000:
        p = p[:200000].rstrip(" ")
    if budget - len(p) < 0:
        break
    budget -= len(p)
    posters.append(p)
print(stock)
print(len(posters))
print("\n".join(posters))
