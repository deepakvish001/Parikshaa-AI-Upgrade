import sys


# Wrong: thinks of roll number 1 and writes a[1] for the first mark. Box 1 is the SECOND
# student; the first student is in box 0. (With only 1 student, a[1] does not even exist.)
def first_mark(a):
    return a[1]


def last_mark(a):
    return a[len(a) - 1]


def middle_mark(a):
    return a[(len(a) - 1) // 2]


data = sys.stdin.buffer.read().split()
t = int(data[0])
pos = 1
out = []
for _ in range(t):
    n = int(data[pos])
    a = [int(x) for x in data[pos + 1:pos + 1 + n]]
    pos += 1 + n
    out.append(f"{first_mark(a)} {last_mark(a)} {middle_mark(a)}")
print("\n".join(out))
