import sys

n = int(sys.stdin.read().split()[0])
m = n                        # tries n itself, so a prime n is printed back
while True:
    is_prime = True
    d = 2
    while d * d <= m:
        if m % d == 0:
            is_prime = False
            break
        d += 1
    if is_prime:
        break
    m += 1
print(m)
