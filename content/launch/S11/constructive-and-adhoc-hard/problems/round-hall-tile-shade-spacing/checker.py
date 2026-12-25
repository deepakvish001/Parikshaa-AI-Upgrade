import sys


def fail(reason):
    print(reason)
    sys.exit(1)


inp = open(sys.argv[1]).read().split()
exp = open(sys.argv[2]).read().split()
out = open(sys.argv[3]).read().split()
e = o = 0
for q in range(int(inp[0])):
    n, a, b = map(int, inp[1 + 3 * q:4 + 3 * q])
    possible = exp[e] != "-1"
    e += n if possible else 1
    if o >= len(out):
        fail("output ends early")
    if out[o] == "-1":
        if possible:
            fail(f"case {q + 1}: printed -1 but a ring exists")
        o += 1
        continue
    row = out[o:o + n]
    o += n
    if len(row) != n:
        fail("output ends early")
    try:
        ring = [int(x) for x in row]
    except ValueError:
        fail(f"case {q + 1}: not an integer")
    if sorted(ring) != list(range(1, n + 1)):
        fail(f"case {q + 1}: not every shade exactly once")
    if a > 1 and b > 1 and n > 1:
        if n <= a * b:
            fail(f"case {q + 1}: this ring cannot exist")
        box = {}
        for i in range(n + a - 1):
            if i >= a:
                del box[(ring[(i - a) % n] - 1) // b]
            x = ring[i % n]
            k = (x - 1) // b
            if k in box or (k - 1 in box and x - box[k - 1] < b) or (k + 1 in box and box[k + 1] - x < b):
                fail(f"case {q + 1}: two close tiles differ by less than b, near place {i % n + 1}")
            box[k] = x
    if not possible:
        fail(f"case {q + 1}: a valid ring where the reference says -1")
if o != len(out):
    fail("extra output")
