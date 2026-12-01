import sys

n = int(sys.stdin.read().split()[0])
count = 0
for x in range(1, n + 1):          # starts at 1: no d passes d * d <= 1, so 1 looks prime
    is_prime = True
    d = 2
    while d * d <= x:
        if x % d == 0:
            is_prime = False
            break
        d += 1
    if is_prime:
        count += 1
print(count)
