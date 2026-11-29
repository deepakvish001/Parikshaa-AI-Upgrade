import sys

n = int(sys.stdin.read().split()[0])
q = 0
p_prime = True               # set once, before the outer loop
q_prime = True
for p in range(2, n // 2 + 1):
    q = n - p
    d = 2
    while d * d <= p:
        if p % d == 0:
            p_prime = False  # once false, it stays false for every later p
            break
        d += 1
    if not p_prime:
        continue
    d = 2
    while d * d <= q:
        if q % d == 0:
            q_prime = False
            break
        d += 1
    if q_prime:
        break
print(p, q)
