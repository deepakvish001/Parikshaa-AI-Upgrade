import sys


def main():
    lines = sys.stdin.buffer.read().decode().split("\n")
    n = int(lines[0])
    out = []
    for line in lines[1:n + 1]:
        ans = 0
        # TODO: skip the leading spaces, read an optional sign and the digits, clamp to 32 bits
        out.append(ans)
    sys.stdout.write("\n".join(map(str, out)) + "\n")


main()
