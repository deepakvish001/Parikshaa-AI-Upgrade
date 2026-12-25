import sys


def clamp(x, n):
    return max(0, min(x, n))


data = sys.stdin.read().split()
text = data[0]
n = len(text)
for i in range(int(data[1])):
    way, a, b = data[2 + 3 * i: 5 + 3 * i]
    a, b = int(a), int(b)
    if way == "back":
        if a < 0:
            a += n
        if b < 0:
            b += n
        a, b = clamp(a, n), clamp(b, n)
    else:
        a, b = sorted((clamp(a, n), clamp(b, n)))
    print("[" + "".join(text[k] for k in range(a, b)) + "]")
