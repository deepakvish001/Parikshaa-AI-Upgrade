import sys

sys.setrecursionlimit(20000)


def is_power_of_two(n):
    # Base case 1: one team left is the champion, and 1 = 2^0.
    if n == 1:
        return True  # viz: one
    # Base case 2: an odd number of teams (more than 1) cannot be paired.
    if n % 2 == 1:
        return False  # viz: odd
    # Recursive case: n is even, so the next round has n / 2 teams.
    half = n // 2  # viz: halve
    return is_power_of_two(half)


def main():
    data = sys.stdin.buffer.read().split()
    t = int(data[0])
    out = []
    for k in range(t):
        n = int(data[1 + k])
        answer = "YES" if is_power_of_two(n) else "NO"
        out.append(answer)  # viz: print
    sys.stdout.write("\n".join(out) + "\n")


main()
