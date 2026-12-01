import sys

# Mistake: counts every turn of the while loop, the moves to the next desk included, instead
# of only the swaps. It prints swaps + n.
data = sys.stdin.buffer.read().split()
n = int(data[0])
a = [int(x) for x in data[1:1 + n]]
steps = 0
i = 0
while i < n:
    steps += 1
    r = a[i]
    if r != i + 1:
        j = r - 1
        a[i], a[j] = a[j], a[i]
    else:
        i += 1
sys.stdout.write(" ".join(map(str, a)) + "\n" + str(steps) + "\n")
