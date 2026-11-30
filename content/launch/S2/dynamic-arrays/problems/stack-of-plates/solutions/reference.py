import sys


def push_plate(s, x):
    # Put plate x on top of the stack: the top is the END of the list.
    s.append(x)  # viz: push


def pop_plate(s):
    # Take the top plate off and return its number as text, or EMPTY.
    if len(s) == 0:
        return "EMPTY"
    x = s.pop()  # viz: pop
    return str(x)


def top_plate(s):
    # Return the number of the top plate as text without removing it, or EMPTY.
    if len(s) == 0:
        return "EMPTY"
    x = s[-1]  # viz: top
    return str(x)


def main():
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
    sys.stdout.write("\n".join(out) + "\n")


main()
