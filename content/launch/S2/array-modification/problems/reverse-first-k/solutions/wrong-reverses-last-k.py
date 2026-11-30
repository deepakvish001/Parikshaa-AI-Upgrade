import sys


# Wrong: reverses the LAST k boxes (n - k to n - 1) instead of the first k.
# When k = n the two are the same, so only tests with k < n catch it.
def reverse_first_k(a, k):
    left = len(a) - k
    right = len(a) - 1
    while left < right:
        tmp = a[left]
        a[left] = a[right]
        a[right] = tmp
        left += 1
        right -= 1


data = sys.stdin.buffer.read().split()
n, k = int(data[0]), int(data[1])
a = [int(v) for v in data[2:2 + n]]
reverse_first_k(a, k)
sys.stdout.write(" ".join(map(str, a)) + "\n")
