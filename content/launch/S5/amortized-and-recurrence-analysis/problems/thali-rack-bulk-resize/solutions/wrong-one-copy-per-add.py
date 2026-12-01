import sys

# Bug: for "+ k" it doubles the rack until everything fits but counts only ONE move of the old
# thalis, as if the rack jumped straight to its final size. The thalis come one by one, so every
# doubling on the way moves them again.
cap, size, copies = 1, 0, 0


def add_thalis(k):
    global cap, size, copies
    if size + k > cap:
        copies += size
        while cap < size + k:
            cap *= 2
    size += k


def remove_thalis(k):
    global cap, size, copies
    while k > 0:
        if cap == 1:
            size -= k
            break
        low = cap // 4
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
