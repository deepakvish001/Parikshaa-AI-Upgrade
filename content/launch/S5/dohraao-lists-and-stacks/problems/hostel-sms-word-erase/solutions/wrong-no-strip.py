import sys

# On ^ it deletes letters back to a space, but it never first deletes the spaces at the end,
# so after "mess__" a ^ stops at once and deletes nothing.


def type_message(keys):
    msg = []
    for ch in keys:
        if ch == "<":
            if msg:
                msg.pop()
        elif ch == "^":
            while msg and msg[-1] != "_":
                msg.pop()
        else:
            msg.append(ch)
    return "".join(msg)


def main():
    data = sys.stdin.read().split()
    t = int(data[0])
    out = []
    for i in range(t):
        text = type_message(data[1 + i])
        out.append(text if text else "EMPTY")
    sys.stdout.write("\n".join(out) + "\n")


main()
