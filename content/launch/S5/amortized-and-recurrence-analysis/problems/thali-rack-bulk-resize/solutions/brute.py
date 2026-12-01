import sys

# Brute force: move the thalis one by one, exactly as the rules say.
data = sys.stdin.read().split()
q = int(data[0])
pos = 1
cap, size, copies = 1, 0, 0
for _ in range(q):
    op, k = data[pos], int(data[pos + 1])
    pos += 2
    for _ in range(k):
        if op == "+":
            if size == cap:
                copies += size
                cap *= 2
            size += 1
        else:
            size -= 1
            if cap > 1 and 4 * size <= cap:
                copies += size
                cap //= 2
print(copies, cap)
