import sys


# Wrong: "odd seats" read as odd INDEXES 1, 3, 5, ... But index 1 is seat 2: these are the
# even seats. With one seat the answer line is even empty.
def odd_seats(a):
    res = []
    for i in range(1, len(a), 2):
        res.append(a[i])
    return res


data = sys.stdin.buffer.read().split()
n = int(data[0])
a = [int(x) for x in data[1:1 + n]]
print(" ".join(map(str, odd_seats(a))))
