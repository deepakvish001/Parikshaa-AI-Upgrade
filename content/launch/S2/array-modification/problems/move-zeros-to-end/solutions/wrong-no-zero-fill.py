import sys


# Wrong: copies the non-zero counts forward with a write index but never fills the tail
# with zeros, so the last boxes keep their old values.
def move_zeros_to_end(a):
    write = 0
    for read in range(len(a)):
        if a[read] != 0:
            a[write] = a[read]
            write += 1


data = sys.stdin.buffer.read().split()
n = int(data[0])
a = [int(v) for v in data[1:1 + n]]
move_zeros_to_end(a)
print(" ".join(map(str, a)))
