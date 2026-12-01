import sys


# Wrong: swaps box i with box n - 1 - i for EVERY i. The first half of the loop reverses the word
# and the second half swaps every pair back, so the word comes out unchanged.
def reverse_word(s):
    a = list(s)
    n = len(a)
    for i in range(n):
        a[i], a[n - 1 - i] = a[n - 1 - i], a[i]
    return "".join(a)


data = sys.stdin.read().split()
t = int(data[0])
print("\n".join(reverse_word(data[1 + k]) for k in range(t)))
