import sys

# Plainly correct: first write down every balance, then look for the best with max() and find
# its first day with index(). 2 passes, no tricky condition.
data = sys.stdin.read().split()
n = int(data[0])
balances = []
bal = 0
for t in data[1:1 + n]:
    bal += int(t)
    balances.append(bal)
best = max(balances)
day = balances.index(best) + 1
print("\n".join(str(b) for b in balances))
print(best, day)
