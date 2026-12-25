import sys


def main():
    data = sys.stdin.read().split()
    seen = {"L": {}, "D": {}}
    out = []
    for i in range(int(data[0])):
        meal, name = data[1 + 2 * i], data[2 + 2 * i]
        gate = seen[meal]
        fresh = name not in gate
        gate[name] = True
        out.append(("yes " if fresh else "no ") + str(len(gate)))
    out.append(f"{len(seen['L'])} {len(seen['D'])}")
    print("\n".join(out))


main()
