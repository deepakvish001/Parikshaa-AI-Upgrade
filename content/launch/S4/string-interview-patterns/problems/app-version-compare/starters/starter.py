import sys


def main():
    tokens = sys.stdin.buffer.read().decode().split()
    q = int(tokens[0])
    out = []
    for t in range(q):
        a, b = tokens[1 + 2 * t], tokens[2 + 2 * t]
        verdict = "="
        # TODO: compare a and b part by part and set verdict to "<", "=" or ">"
        out.append(verdict)
    sys.stdout.write("\n".join(out) + "\n")


main()
