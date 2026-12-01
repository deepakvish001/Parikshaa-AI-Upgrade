import sys


def main():
    data = sys.stdin.buffer.read().split()
    t = int(data[0])
    out = []
    for k in range(t):
        a = data[1 + 2 * k].decode()   # Ravi's keys
        b = data[2 + 2 * k].decode()   # Meena's keys
        equal = False
        # TODO: decide whether a and b leave the same final text
        out.append("YES" if equal else "NO")
    sys.stdout.write("\n".join(out) + "\n")


main()
