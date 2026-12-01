import sys


# Wrong: calls a.remove(v) while a for loop walks over the same list. Each remove shifts the
# rest of the list left, so the loop jumps over the value right after a removed x; of two x
# in a row, the second one stays.
def remove_all(a, x):
    for v in a:
        if v == x:
            a.remove(v)
    return len(a)


data = sys.stdin.buffer.read().split()
n, x = int(data[0]), int(data[1])
a = [int(v) for v in data[2:2 + n]]
m = remove_all(a, x)
sys.stdout.write(str(m) + "\n" + " ".join(map(str, a[:m])) + "\n")
