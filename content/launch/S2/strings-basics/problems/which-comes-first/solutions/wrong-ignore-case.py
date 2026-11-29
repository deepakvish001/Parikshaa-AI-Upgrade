import sys


# Wrong: compares the lowercased words, like a printed dictionary. But the order here is by
# character codes, where every capital comes before every small letter: Zoo comes before apple.
def first_in_order(a, b):
    x, y = a.lower(), b.lower()
    if x < y:
        return a
    if y < x:
        return b
    return "EQUAL"


data = sys.stdin.read().split()
t = int(data[0])
print("\n".join(first_in_order(data[1 + 2 * k], data[2 + 2 * k]) for k in range(t)))
