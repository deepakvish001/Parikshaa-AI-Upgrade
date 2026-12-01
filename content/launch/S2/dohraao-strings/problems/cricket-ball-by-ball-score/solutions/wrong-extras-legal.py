import sys

# Wrong: counts every token as a ball of the over, so wides and no-balls push the overs forward
# although they are bowled again.
tokens = sys.stdin.readline().split()
runs = wickets = balls = 0
for tok in tokens:
    if wickets == 10:
        break
    balls += 1
    if tok == "W":
        wickets += 1
    elif tok == "wd":
        runs += 1
    elif tok[0] == "n":
        runs += 1 + (int(tok[2]) if len(tok) == 3 else 0)
    else:
        runs += int(tok)
print(f"{runs}/{wickets} {balls // 6}.{balls % 6}")
