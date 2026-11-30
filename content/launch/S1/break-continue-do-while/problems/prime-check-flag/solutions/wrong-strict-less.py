import sys

n = int(sys.stdin.read().split()[0])
is_prime = n != 1
d = 2
while d * d < n:          # < instead of <=: for 49 the divisor 7 is never tried
    if n % d == 0:
        is_prime = False
        break
    d += 1
print("PRIME" if is_prime else "NOT PRIME")
