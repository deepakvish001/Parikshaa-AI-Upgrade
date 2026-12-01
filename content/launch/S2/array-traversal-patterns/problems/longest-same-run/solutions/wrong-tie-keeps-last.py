import sys


# Wrong: uses >= instead of >. A later block that only equals the best length takes over,
# so on a tie the last block wins instead of the first.
def longest_same_run(a):
    best_len = 1
    best_val = a[0]
    cur = 1
    for i in range(1, len(a)):
        if a[i] == a[i - 1]:
            cur += 1
        else:
            cur = 1
        if cur >= best_len:
            best_len = cur
            best_val = a[i]
    return best_len, best_val


data = sys.stdin.buffer.read().split()
n = int(data[0])
a = [int(x) for x in data[1:1 + n]]
length, value = longest_same_run(a)
print(length, value)
