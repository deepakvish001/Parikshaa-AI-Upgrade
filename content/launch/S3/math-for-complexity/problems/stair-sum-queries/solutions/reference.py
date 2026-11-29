import sys

out = []


def stair_sum(n):
    both = n * (n + 1)             # viz: pairs
    total = both // 2              # viz: halve
    return total


def main():
    data = sys.stdin.buffer.read().split()
    t = int(data[0])
    for i in range(t):
        n = int(data[1 + i])
        out.append(stair_sum(n))   # viz: answer
    sys.stdout.write("\n".join(map(str, out)) + "\n")


main()
