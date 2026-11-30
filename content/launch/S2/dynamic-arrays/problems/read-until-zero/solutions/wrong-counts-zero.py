import sys


# Wrong: adds every number to the list first and checks for 0 after, so the 0 marker
# is stored too. The count is one too big and the reversed list starts with 0.
def read_until_zero(data):
    v = []
    for t in data:
        x = int(t)
        v.append(x)
        if x == 0:
            break
    return v


data = sys.stdin.buffer.read().split()
v = read_until_zero(data)
print(len(v))
print(" ".join(map(str, v[::-1])))
