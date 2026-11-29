import sys

# Plainly correct: for every window, put its k codes in a fresh set and print the set's size.
# O(n * k), fine for the small tests.
data = sys.stdin.read().split()
n, k = int(data[0]), int(data[1])
a = data[2:2 + n]
answers = [len(set(a[s:s + k])) for s in range(n - k + 1)]
print(" ".join(map(str, answers)))
