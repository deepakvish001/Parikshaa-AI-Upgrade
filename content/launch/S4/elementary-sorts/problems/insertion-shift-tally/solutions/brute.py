import sys

# Plainly correct: move each new stamp left by neighbour swaps while the stamp before it is strictly larger.
# Every such swap is exactly one shift of the larger stamp to the right.
data = sys.stdin.read().split()
n = int(data[0])
a = [int(x) for x in data[1:1 + n]]
shifts = 0
for i in range(1, n):
    j = i
    while j > 0 and a[j - 1] > a[j]:
        a[j - 1], a[j] = a[j], a[j - 1]
        shifts += 1
        j -= 1
print(shifts)
