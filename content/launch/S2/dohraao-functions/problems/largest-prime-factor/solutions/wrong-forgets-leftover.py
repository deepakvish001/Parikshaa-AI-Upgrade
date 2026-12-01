import sys


# Wrong: divides out every i with i * i <= n, but never looks at what is left of n.
# For 26 it finds 2, then 13 is left and is lost.
def largest_prime_factor(n):
    answer = 1
    i = 2
    while i * i <= n:
        while n % i == 0:
            answer = i
            n //= i
        i += 1
    return answer


data = sys.stdin.read().split()
t = int(data[0])
print("\n".join(str(largest_prime_factor(int(data[k]))) for k in range(1, t + 1)))
