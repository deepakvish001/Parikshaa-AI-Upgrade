import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

kind = A[1]
size = A[2]


def build():
    if kind == "deep" or kind == "deepk":
        d = size // 8
        head = "".join(("2*(" if kind == "deepk" and i < 20 else "(") for i in range(d))
        tail = "".join(")+%d+%d" % (rng.randint(1, 9), rng.randint(1, 9)) for _ in range(d))
        return head + "5+7+9" + tail + ")" * 0
    if kind == "wide":
        return "(" + "+".join(str(rng.randint(999000, 1000000)) for _ in range(size // 8)) + ")"
    if kind == "big":
        return "99*(99*(99*(300000+300000+300000)+1+1)+1+1)+99*(1000000)"
    out = []
    depth = 0
    cap = 30 if kind == "tiny" else 1000
    while True:
        if rng.random() < 0.3:
            out.append("%d*" % rng.randint(1, 3 if size > 100 else 9))
        if len(out) < size and rng.random() < (0.55 if kind == "nest" else 0.3):
            out.append("(")
            depth += 1
            continue
        out.append(str(rng.randint(1, 3 if kind == "ties" else cap)))
        while depth and (rng.random() < 0.3 or len(out) >= size):
            out.append(")")
            depth -= 1
        if len(out) >= size and depth == 0:
            break
        out.append("+")
    return "".join(out)


def raw(s):
    st, total, k, num = [], 0, 1, 0
    for ch in s + "+":
        if ch.isdigit():
            num = num * 10 + int(ch)
        elif ch == "*":
            k, num = num, 0
        elif ch == "(":
            st.append((total, k))
            total, k = 0, 1
        else:
            if num:
                total, k, num = total + k * num, 1, 0
            if ch == ")":
                v = total
                total, k = st.pop()
                total, k = total + k * v, 1
    return total


s = build()
while s.count("(") > s.count(")"):
    s += ")"
if raw(s) > 10 ** 12:
    import re
    s = re.sub(r"\d+\*", "", s)
print(s)
