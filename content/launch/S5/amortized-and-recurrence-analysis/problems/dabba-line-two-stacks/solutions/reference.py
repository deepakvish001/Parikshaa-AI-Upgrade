import sys

# The line of dabbas is a queue made of two crates (stacks).
# inp: crate A, where new dabbas go on top. out: crate B, its top is the oldest dabba.
inp = []
out = []
moves = 0


def push_dabba(x):
    # A new dabba always goes on top of crate A.
    inp.append(x)  # viz: push


def pop_dabba():
    # Return the number of the oldest dabba and remove it, or -1 if there is no dabba.
    global moves
    if not out:
        # Crate B is empty: move every dabba of crate A, top first. Now the oldest is on top of B.
        while inp:
            x = inp.pop()
            out.append(x)
            moves += 1  # viz: move
    if not out:
        return -1  # viz: empty
    x = out.pop()
    return x  # viz: pop


def main():
    data = sys.stdin.buffer.read().split()
    q = int(data[0])
    pos = 1
    res = []
    for _ in range(q):
        if data[pos] == b"+":
            push_dabba(int(data[pos + 1]))
            pos += 2
        else:
            x = pop_dabba()
            res.append("EMPTY" if x == -1 else str(x))
            pos += 1
    res.append(str(moves))
    sys.stdout.write("\n".join(res) + "\n")


main()
