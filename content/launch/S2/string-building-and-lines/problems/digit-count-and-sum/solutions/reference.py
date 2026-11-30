import sys


def digit_info(n):
    # Write n as text: the length is the digit count, and each character is one digit.
    s = str(n)  # viz: text
    total = 0
    for ch in s:
        total += ord(ch) - ord("0")  # viz: digit
    return str(len(s)) + " " + str(total)


def main():
    data = sys.stdin.read().split()
    t = int(data[0])
    out = []
    for k in range(t):
        n = int(data[1 + k])
        answer = digit_info(n)
        out.append(answer)
    sys.stdout.write("\n".join(out) + "\n")


main()
