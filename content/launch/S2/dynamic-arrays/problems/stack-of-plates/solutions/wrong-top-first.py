import sys


def push_plate(s, x):
    s.append(x)


def pop_plate(s):
    if len(s) == 0:
        return "EMPTY"
    return str(s.pop())


# Wrong: reads s[0], the FIRST plate pushed (the bottom of the stack), instead of s[-1].
def top_plate(s):
    if len(s) == 0:
        return "EMPTY"
    return str(s[0])


data = sys.stdin.buffer.read().split()
q = int(data[0])
s = []
out = []
pos = 1
for _ in range(q):
    op = data[pos].decode()
    pos += 1
    if op == "push":
        push_plate(s, int(data[pos]))
        pos += 1
    elif op == "pop":
        out.append(pop_plate(s))
    elif op == "top":
        out.append(top_plate(s))
    else:
        out.append(str(len(s)))
print("\n".join(out))
