import sys

# Plainly correct and slow: the n seats stay in place and a child who leaves just
# stands up. The parcel moves 1 seat at a time, |s| times, skipping empty seats.
data = sys.stdin.read().split()
n = int(data[0])
sitting = [True] * (n + 1)
holder = 1


def next_seat(p):
    p = p % n + 1
    while not sitting[p]:
        p = p % n + 1
    return p


def prev_seat(p):
    p = n if p == 1 else p - 1
    while not sitting[p]:
        p = n if p == 1 else p - 1
    return p


order = []
for j in range(n - 1):
    s = int(data[1 + j])
    for _ in range(abs(s)):
        holder = next_seat(holder) if s > 0 else prev_seat(holder)
    order.append(holder)
    sitting[holder] = False
    holder = next_seat(holder)
print(" ".join(map(str, order)))
print(holder)
