import sys

out = []


def halvings(n):
    steps = 0                      # viz: start
    while n > 1:
        n = n // 2                 # viz: halve
        steps += 1
    return steps


def main():
    data = sys.stdin.buffer.read().split()
    t = int(data[0])
    for i in range(t):
        n = int(data[1 + i])
        out.append(halvings(n))    # viz: answer
    sys.stdout.write("\n".join(map(str, out)) + "\n")


main()
