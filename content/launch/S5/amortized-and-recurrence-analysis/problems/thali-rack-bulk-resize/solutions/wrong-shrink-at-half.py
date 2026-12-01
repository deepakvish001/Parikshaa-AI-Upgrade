import sys

# Bug: halves the rack as soon as it is half empty (2 * size <= cap) instead of a quarter full.
# Then one thali in and one out at the edge make the rack double and halve again and again.
cap, size, copies = 1, 0, 0


def add_thalis(k):
    global cap, size, copies
    while k > 0:
        if size == cap:
            copies += size
            cap *= 2
        take = min(cap - size, k)
        size += take
        k -= take


def remove_thalis(k):
    global cap, size, copies
    while k > 0:
        if cap == 1:
            size -= k
            break
        low = cap // 2
        need = size - low
        if k < need:
            size -= k
            k = 0
        else:
            size = low
            k -= need
            copies += size
            cap //= 2


data = sys.stdin.buffer.read().split()
q = int(data[0])
pos = 1
for _ in range(q):
    op, k = data[pos], int(data[pos + 1])
    pos += 2
    if op == b"+":
        add_thalis(k)
    else:
        remove_thalis(k)
print(copies, cap)
