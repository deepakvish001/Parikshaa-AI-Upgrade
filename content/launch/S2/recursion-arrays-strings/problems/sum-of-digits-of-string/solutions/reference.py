import sys

sys.setrecursionlimit(20000)


def digit_sum(s, i):
    # Base case: past the last character, nothing is left to add.
    if i == len(s):
        return 0  # viz: base
    # One character to one digit: '7' - '0' = 7. Never the character code itself.
    digit = ord(s[i]) - ord("0")
    # Leap of faith: digit_sum(s, i + 1) is the sum of s[i+1..].
    rest = digit_sum(s, i + 1)
    total = digit + rest  # viz: add
    return total


def main():
    data = sys.stdin.read().split()
    t = int(data[0])
    out = []
    for k in range(t):
        s = data[1 + k]
        answer = digit_sum(s, 0)
        out.append(str(answer))  # viz: print
    sys.stdout.write("\n".join(out) + "\n")


main()
