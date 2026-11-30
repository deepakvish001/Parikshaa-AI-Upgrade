import sys

out = []


def digit_count(n):
    digits = 0                     # viz: start
    while n > 0:
        n = n // 10                # viz: divide
        digits += 1
    return digits


def main():
    data = sys.stdin.buffer.read().split()
    t = int(data[0])
    for i in range(t):
        n = int(data[1 + i])
        out.append(digit_count(n))     # viz: answer
    sys.stdout.write("\n".join(map(str, out)) + "\n")


main()
