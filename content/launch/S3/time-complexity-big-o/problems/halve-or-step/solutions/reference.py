import sys

out = []


def count_moves(n):
    # An odd move is always followed by a halving, so there are at most 2 * 60 moves.
    steps = 0                      # viz: start
    while n > 1:
        steps += 1
        if n % 2 == 0:
            n //= 2                # viz: halve
        else:
            n -= 1                 # viz: step
    return steps


def main():
    data = sys.stdin.buffer.read().split()
    t = int(data[0])
    for i in range(t):
        n = int(data[1 + i])
        out.append(count_moves(n))   # viz: answer
    sys.stdout.write("\n".join(map(str, out)) + "\n")


main()
