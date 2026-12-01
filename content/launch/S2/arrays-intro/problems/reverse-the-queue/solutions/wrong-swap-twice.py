import sys


# Wrong: reverses in place by swapping a[i] with a[n - 1 - i] for EVERY i. The first half
# of the loop reverses the queue and the second half swaps every pair back again.
def reverse_queue(a):
    n = len(a)
    for i in range(n):
        a[i], a[n - 1 - i] = a[n - 1 - i], a[i]
    return a


data = sys.stdin.buffer.read().split()
n = int(data[0])
a = [int(x) for x in data[1:1 + n]]
print(" ".join(map(str, reverse_queue(a))))
