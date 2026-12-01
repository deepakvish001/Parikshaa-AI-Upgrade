import sys

parts = []


def main():
    n = int(sys.stdin.buffer.read().split()[0])
    for i in range(1, n + 1):
        parts.append(str(i))           # viz: piece
    line = ", ".join(parts)            # viz: done
    sys.stdout.write(line + "\n")


main()
