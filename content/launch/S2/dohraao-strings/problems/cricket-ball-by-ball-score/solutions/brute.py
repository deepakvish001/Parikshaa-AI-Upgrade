import sys

# Brute force: first cut the line just after the 10th wicket, then walk the kept balls three times:
# once for the runs, once for the wickets, once for the legal balls. Then count overs one ball at a time.
tokens = sys.stdin.readline().split()
kept = []
w = 0
for tok in tokens:
    if w == 10:
        break
    kept.append(tok)
    if tok == "W":
        w += 1
runs = 0
for tok in kept:
    if tok == "wd" or tok == "nb":
        runs += 1
    elif tok.startswith("nb"):
        runs += 1 + int(tok[2:])
    elif tok != "W":
        runs += int(tok)
wickets = sum(1 for tok in kept if tok == "W")
legal = sum(1 for tok in kept if tok == "W" or tok.isdigit())
overs, balls = 0, 0
for _ in range(legal):
    balls += 1
    if balls == 6:
        overs += 1
        balls = 0
print(f"{runs}/{wickets} {overs}.{balls}")
