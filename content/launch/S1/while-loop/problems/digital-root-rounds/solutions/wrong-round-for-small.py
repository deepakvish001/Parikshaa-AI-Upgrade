import sys

n = int(sys.stdin.read().split()[0])
# Always does a first digit sum, even when n already has 1 digit, and counts it as a round.
s = 0
while n > 0:
    s = s + n % 10
    n = n // 10
n = s
rounds = 1
while n >= 10:
    s = 0
    while n > 0:
        s = s + n % 10
        n = n // 10
    n = s
    rounds = rounds + 1
print(rounds, n)
