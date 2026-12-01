import sys

out = []


def position(n):
    pairs = n // 2                 # viz: pairs
    if n % 2 == 0:
        pos = -pairs               # viz: even
    else:
        pos = -pairs + n           # viz: odd
    return pos


def main():
    data = sys.stdin.buffer.read().split()
    t = int(data[0])
    for i in range(t):
        n = int(data[1 + i])       # viz: read
        out.append(position(n))    # viz: answer
    sys.stdout.write("\n".join(map(str, out)) + "\n")


main()
