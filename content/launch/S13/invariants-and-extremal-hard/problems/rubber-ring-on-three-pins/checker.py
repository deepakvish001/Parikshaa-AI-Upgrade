import sys


def no(why):
    print(why)
    sys.exit(1)


data = [int(x) for x in open(sys.argv[1]).read().split()]
n, k = data[:2]
xs, ys = data[2::2], data[3::2]
try:
    out = [int(x) for x in open(sys.argv[3]).read().split()]
except ValueError:
    no("the output has something that is not an integer")
if len(out) != 3 or len(set(out)) != 3:
    no("expected three different pin numbers")
if min(out) < 1 or max(out) > n:
    no("a pin number is out of range")
(ax, ay), (bx, by), (cx, cy) = [(xs[i - 1], ys[i - 1]) for i in out]
d = 2 * (ax * (by - cy) + bx * (cy - ay) + cx * (ay - by))
if d == 0:
    no("the three pins lie on one line")
A, B, C = ax * ax + ay * ay, bx * bx + by * by, cx * cx + cy * cy
# the centre is (ux / d, uy / d); a pin is inside when x^2 + y^2 - 2 (centre . pin) is smaller than for pin a
ux = A * (by - cy) + B * (cy - ay) + C * (ay - by)
uy = A * (cx - bx) + B * (ax - cx) + C * (bx - ax)
if d < 0:
    d, ux, uy = -d, -ux, -uy
edge = A * d - 2 * (ax * ux + ay * uy)
inside = outside = 0
for x, y in zip(xs, ys):
    here = (x * x + y * y) * d - 2 * (x * ux + y * uy)
    inside += here < edge
    outside += here > edge
if inside > k:
    no(f"{inside} pins are inside the ring, more than {k}")
if outside > n - 3 - k:
    no(f"{outside} pins are outside the ring, more than {n - 3 - k}")
