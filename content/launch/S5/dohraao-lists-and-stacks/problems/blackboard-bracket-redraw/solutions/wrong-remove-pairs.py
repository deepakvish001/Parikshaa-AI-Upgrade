import sys

# Slow idea (right answers, too slow): rub out every "()" again and again until none is left, then
# count what remains. On "((((...))))" each round removes only the innermost pair, so a string of
# 8 * 10^5 brackets needs 4 * 10^5 rounds over the whole string.


def min_redraw_time(s, a, b):
    if len(s) % 2 == 1:
        return -1
    while "()" in s:
        s = s.replace("()", "")
    lonely = s.count(")")
    waiting = len(s) - lonely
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
