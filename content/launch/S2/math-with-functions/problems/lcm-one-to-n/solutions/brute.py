import sys


# Brute force without gcd: add the lights one by one. To fit light i in,
# walk the multiples of the current answer until one is divisible by i.
def lcm_one_to(n):
    ans = 1
    for i in range(2, n + 1):
        m = ans
        while m % i != 0:
            m += ans
        ans = m
    return ans


data = sys.stdin.read().split()
t = int(data[0])
print("\n".join(str(lcm_one_to(int(data[1 + k]))) for k in range(t)))
