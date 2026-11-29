import sys


# Wrong: moves i by 1 instead of 2. Box 1 is swapped with box 2 right after box 0 was swapped
# with box 1, so the first value is carried one box further at every step and ends up last.
def swap_neighbour_pairs(a):
    for i in range(len(a) - 1):
        tmp = a[i]
        a[i] = a[i + 1]
        a[i + 1] = tmp


data = sys.stdin.buffer.read().split()
n = int(data[0])
a = [int(v) for v in data[1:1 + n]]
swap_neighbour_pairs(a)
sys.stdout.write(" ".join(map(str, a)) + "\n")
