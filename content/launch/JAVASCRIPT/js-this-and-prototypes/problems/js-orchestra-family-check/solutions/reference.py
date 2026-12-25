import sys


class Node:
    def __init__(self, up):
        self.up = up


def main():
    lines = sys.stdin.read().split("\n")
    root = Node(None)
    types = {"Object": root}
    for name in ("Array", "Function", "String", "Number"):
        types[name] = Node(root)
    things = {}
    out = []
    for i in range(1, int(lines[0]) + 1):
        w = lines[i].split()
        cmd = w[0]
        if cmd == "family":
            types[w[1]] = Node(root if w[2] == "-" else types[w[2]])
        elif cmd == "player":
            things[w[1]] = Node(types[w[2]])
        elif cmd == "clone":
            things[w[1]] = Node(things[w[2]])
        elif cmd == "proto":
            things[w[1]] = types[w[2]]
        elif cmd == "move":
            things[w[1]].up = types[w[2]]
        elif cmd == "swap":
            types[w[1]] = Node(types[w[1]].up)
        else:
            if cmd == "ask":
                start = things[w[1]].up
            elif w[1] == "object":
                start = root
            elif w[1] == "array":
                start = types["Array"]
            elif w[1] == "function":
                start = types["Function"]
            else:
                start = None
            want = types[w[2]]
            while start is not None and start is not want:
                start = start.up
            out.append("no" if start is None else "yes")
    print("\n".join(out))


main()
