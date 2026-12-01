import sys


# Wrong: "upside down" is done by reversing each row, which turns the picture left to right.
# The rows stay in their old order, so the first part prints the mirror instead of the flip.
def flip_upside_down(g):
    return [row[::-1] for row in g]


def mirror_left_right(g):
    return [row[::-1] for row in g]


data = sys.stdin.buffer.read().split()
n, m = int(data[0]), int(data[1])
g = [[int(x) for x in data[2 + r * m: 2 + (r + 1) * m]] for r in range(n)]
out = [" ".join(map(str, row)) for row in flip_upside_down(g)]
out += [" ".join(map(str, row)) for row in mirror_left_right(g)]
print("\n".join(out))
