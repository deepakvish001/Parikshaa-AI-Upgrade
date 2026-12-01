import math
import sys

out = []


def square_sizes(n):
    # The float square root is a guess: n above 2^53 is rounded before sqrt sees it.
    r = int(math.sqrt(n))                 # viz: guess
    while r * r > n:
        r -= 1                            # viz: down
    while (r + 1) * (r + 1) <= n:
        r += 1
    return r


def main():
    data = sys.stdin.buffer.read().split()
    t = int(data[0])
    for i in range(t):
        n = int(data[1 + i])
        out.append(square_sizes(n))       # viz: answer
    sys.stdout.write("\n".join(map(str, out)) + "\n")


main()
