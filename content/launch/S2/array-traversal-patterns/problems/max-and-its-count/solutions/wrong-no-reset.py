import sys


# Wrong: when a new biggest value is found, the count is not started again at 1. The count of the
# old best carries over, so the answer counts every time the best grew or was matched.
def max_and_its_count(a):
    best = a[0]
    count = 1
    for i in range(1, len(a)):
        if a[i] > best:
            best = a[i]
        if a[i] == best:
            count += 1
    return best, count


data = sys.stdin.buffer.read().split()
n = int(data[0])
a = [int(x) for x in data[1:1 + n]]
best, count = max_and_its_count(a)
print(best, count)
