import sys

# Plainly correct, no map: try the candidates in sorted order and count each one's votes by
# scanning all slips. Trying in sorted order with a strict > keeps the smallest name on a tie.
data = sys.stdin.read().split()
n = int(data[0])
votes = data[1:1 + n]
best, best_c = None, 0
for name in sorted(set(votes)):
    c = sum(1 for v in votes if v == name)
    if c > best_c:
        best, best_c = name, c
print(best, best_c)
