import sys


# Wrong: the slabs are right, but it forgets that the fine is never more than the price of the book.
def fine_of(d, p):
    if d <= 7:
        return 2 * d
    if d <= 30:
        return 14 + 5 * (d - 7)
    return 129 + 10 * (d - 30)


data = sys.stdin.read().split()
q = int(data[0])
out = []
for i in range(q):
    out.append(str(fine_of(int(data[1 + 2 * i]), int(data[2 + 2 * i]))))
print(" ".join(out))
