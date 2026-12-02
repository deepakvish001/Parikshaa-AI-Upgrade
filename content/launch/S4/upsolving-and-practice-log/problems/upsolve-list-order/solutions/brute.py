import sys

# Plainly correct, rule by rule: the hardest solved difficulty; every unsolved problem not above it;
# then 2 times the easiest unsolved problem above it that is not taken yet (earliest letter on a tie);
# finally order the whole list by (difficulty, letter) with a simple selection sort.
data = sys.stdin.read().split()
t = int(data[0])
pos = 1
for _ in range(t):
    n = int(data[pos])
    d = [int(x) for x in data[pos + 1:pos + 1 + n]]
    s = data[pos + 1 + n]
    pos += n + 2
    solved = [i for i in range(n) if s[i] == "1"]
    hard = max((d[i] for i in solved), default=None)
    chosen = [i for i in range(n) if s[i] == "0" and hard is not None and d[i] <= hard]
    for _ in range(2):
        best = None
        for i in range(n):
            if s[i] == "0" and i not in chosen and (hard is None or d[i] > hard):
                if best is None or d[i] < d[best]:
                    best = i
        if best is not None:
            chosen.append(best)
    order = []
    while chosen:
        b = min(chosen, key=lambda i: (d[i], i))
        order.append(b)
        chosen.remove(b)
    print(" ".join(chr(65 + i) for i in order) if order else "none")
