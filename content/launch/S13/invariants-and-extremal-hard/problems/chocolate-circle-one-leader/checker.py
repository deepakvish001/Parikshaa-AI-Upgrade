import sys


def no(why):
    print(why)
    sys.exit(1)


data = [int(x) for x in open(sys.argv[1]).read().split()]
n, m, k = data[:3]
number = {}
for i in range(m):
    u, v, w = data[3 + 3 * i:6 + 3 * i]
    number[u, v] = number[v, u] = w
try:
    out = [int(x) for x in open(sys.argv[3]).read().split()]
except ValueError:
    no("the output has something that is not an integer")
if not out:
    no("the output is empty")
size, circle = out[0], out[1:]
if not 3 <= size <= n:
    no(f"a circle needs from 3 to {n} kids, not {size}")
if len(circle) != size:
    no(f"expected {size} kids after the first number, got {len(circle)}")
if len(set(circle)) != size:
    no("a kid stands in the circle twice")
if min(circle) < 1 or max(circle) > n:
    no("a kid's number is out of range")
total = 0
for i in range(size):
    pair = circle[i], circle[(i + 1) % size]
    if pair not in number:
        no(f"kids {pair[0]} and {pair[1]} are not friends")
    if 0 < i < size - 1:
        total += number[pair]
if total % k:
    no(f"the boxes away from the leader add to {total}, not divisible by {k}")
