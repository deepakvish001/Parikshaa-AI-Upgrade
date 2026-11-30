import sys

n = int(sys.stdin.read().split()[0])
best_d = 0
best_c = -1
for d in range(10):
    m = n
    c = 0
    while True:
        if m % 10 == d:
            c += 1
        m //= 10
        if m == 0:
            break
    if c >= best_c:          # >= lets a later, larger digit take over on a tie
        best_d = d
        best_c = c
print(best_d, best_c)
