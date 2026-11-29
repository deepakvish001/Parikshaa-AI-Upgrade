import sys


# Wrong: returns 0 when the number is not found. The statement asks for -1,
# because 0 could be mistaken for a position.
def find_ticket(a, x):
    for i in range(len(a)):
        if a[i] == x:
            return i + 1
    return 0


data = sys.stdin.buffer.read().split()
n = int(data[0])
a = [int(x) for x in data[1:1 + n]]
q = int(data[1 + n])
out = [str(find_ticket(a, int(data[2 + n + k]))) for k in range(q)]
print("\n".join(out))
