import sys

# Mistake: forgets that an odd number of brackets can never be balanced, and prints a cost
# instead of -1.


def min_redraw_time(s, a, b):
    waiting = lonely = 0
    for ch in s:
        if ch == "(":
            waiting += 1
        elif waiting > 0:
            waiting -= 1
        else:
            lonely += 1
    return b * ((lonely + 1) // 2) + a * ((waiting + 1) // 2)


data = sys.stdin.buffer.read().split()
t = int(data[0])
out = []
pos = 1
for _ in range(t):
    a, b = int(data[pos]), int(data[pos + 1])
    s = data[pos + 2].decode()
    pos += 3
    out.append(str(min_redraw_time(s, a, b)))
print("\n".join(out))
