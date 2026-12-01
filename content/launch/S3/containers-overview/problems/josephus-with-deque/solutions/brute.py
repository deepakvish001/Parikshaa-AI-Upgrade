import sys

# Plainly correct: keep a flag for every child, and walk around the circle counting only the
# children who are still sitting. O(n) per step of the walk in the worst case, fine for small n.
n, k = map(int, sys.stdin.read().split())
sitting = [True] * (n + 1)
order = []
pos = 0  # the child counted last (0 = nobody yet; child 1 is counted first)
for _ in range(n):
    count = 0
    while count < k:
        pos = pos % n + 1
        if sitting[pos]:
            count += 1
    sitting[pos] = False
    order.append(pos)
print(" ".join(map(str, order)))
