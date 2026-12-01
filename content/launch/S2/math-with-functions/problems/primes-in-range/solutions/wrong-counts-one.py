import sys


# Wrong: forgets the rule "n < 2 is not prime". For n = 1 the loop never runs,
# so 1 is counted as a prime.
def is_prime(n):
    i = 2
    while i * i <= n:
        if n % i == 0:
            return False
        i += 1
    return True


data = sys.stdin.read().split()
l, r = int(data[0]), int(data[1])
count = 0
for k in range(l, r + 1):
    if is_prime(k):
        count += 1
print(count)
