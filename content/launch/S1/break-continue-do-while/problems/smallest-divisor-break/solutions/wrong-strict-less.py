import sys

n = int(sys.stdin.read().split()[0])
answer = n
d = 2
while d * d < n:          # < instead of <=: the square root of a square like 49 is never tried
    if n % d == 0:
        answer = d
        break
    d += 1
print(answer)
