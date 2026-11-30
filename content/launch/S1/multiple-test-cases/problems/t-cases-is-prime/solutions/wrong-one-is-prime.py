import sys

data = sys.stdin.read().split()
t = int(data[0])
for i in range(1, t + 1):
    n = int(data[i])
    prime = True                  # forgets that 1 is not prime: for n = 1 the loop never runs
    d = 2
    while d * d <= n:
        if n % d == 0:
            prime = False
            break
        d += 1
    print("YES" if prime else "NO")
