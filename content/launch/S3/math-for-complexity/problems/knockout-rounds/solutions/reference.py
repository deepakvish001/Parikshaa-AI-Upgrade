import sys

out = []


def rounds_needed(n):
    rounds = 0                     # viz: start
    while n > 1:
        n = (n + 1) // 2           # viz: round
        rounds += 1
    return rounds


def main():
    data = sys.stdin.buffer.read().split()
    t = int(data[0])
    for i in range(t):
        n = int(data[1 + i])
        out.append(f"{rounds_needed(n)} {n - 1}")     # viz: answer
    sys.stdout.write("\n".join(out) + "\n")


main()
