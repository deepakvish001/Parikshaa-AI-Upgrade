import sys

sys.setrecursionlimit(20000)


def text_digit_sum(ticket):
    # The ticket is text: add the value of every digit character.
    total = 0
    for ch in ticket:
        total += ord(ch) - ord("0")
    return total


def digit_sum(n):
    # Recursion on a number: last digit + digit sum of the rest.
    if n < 10:
        return n
    return n % 10 + digit_sum(n // 10)


def digital_root(n):
    if n < 10:
        return n  # base case: one digit left
    s = digit_sum(n)  # viz: again
    return digital_root(s)


def main():
    data = sys.stdin.buffer.read().decode().split()
    t = int(data[0])
    out = []
    for k in range(t):
        ticket = data[1 + k]
        total = text_digit_sum(ticket)  # viz: sum
        answer = digital_root(total)
        out.append(str(answer))  # viz: print
    sys.stdout.write("\n".join(out) + "\n")


main()
