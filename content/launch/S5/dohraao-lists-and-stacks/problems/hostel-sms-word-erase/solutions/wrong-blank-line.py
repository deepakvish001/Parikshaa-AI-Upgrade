import sys

# Types correctly, but prints an empty line for an empty message instead of EMPTY.


def type_message(keys):
    msg = []
    for ch in keys:
        if ch == "<":
            if msg:
                msg.pop()
        elif ch == "^":
            while msg and msg[-1] == "_":
                msg.pop()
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
        out.append(type_message(data[1 + i]))
    sys.stdout.write("\n".join(out) + "\n")


main()
