import sys


def clean_and_double(s):
    # int() reads the digits and drops the leading zeros; str() writes the number back.
    value = int(s)  # viz: parse
    doubled = value * 2  # viz: double
    return str(value) + " " + str(doubled)


def main():
    data = sys.stdin.read().split()
    t = int(data[0])
    out = []
    for k in range(t):
        s = data[1 + k]
        answer = clean_and_double(s)
        out.append(answer)  # viz: print
    sys.stdout.write("\n".join(out) + "\n")


main()
