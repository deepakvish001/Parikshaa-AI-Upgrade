import sys

LOW, HIGH = -2**31, 2**31 - 1


def main():
    lines = sys.stdin.buffer.read().decode().split("\n")
    n = int(lines[0])
    out = []
    for line in lines[1:n + 1]:
        i = 0
        while i < len(line) and line[i] == " ":   # skip the leading spaces
            i += 1
        sign = 1
        if i < len(line) and (line[i] == "+" or line[i] == "-"):
            if line[i] == "-":
                sign = -1
            i += 1
        value = 0
        while i < len(line) and "0" <= line[i] <= "9":
            value = value * 10 + (ord(line[i]) - ord("0"))   # viz: digit
            if value > 2**31:   # already past every 32-bit value: the reading is clamped
                break
            i += 1
        ans = max(LOW, min(HIGH, sign * value))
        out.append(ans)   # viz: done
    sys.stdout.write("\n".join(map(str, out)) + "\n")


main()
