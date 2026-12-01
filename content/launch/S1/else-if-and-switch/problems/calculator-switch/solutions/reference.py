import sys


def main():
    data = sys.stdin.read().split()
    a, op, b = int(data[0]), data[1], int(data[2])   # viz: read
    if (op == "/" or op == "%") and b == 0:          # viz: zero
        ans = "ERROR"
    elif op == "+":                                  # viz: switch
        ans = str(a + b)
    elif op == "-":
        ans = str(a - b)
    elif op == "*":
        ans = str(a * b)
    else:
        q = abs(a) // abs(b)          # divide the sizes: this cuts toward zero
        if (a < 0) != (b < 0):
            q = -q                    # exactly one sign is negative: the quotient is negative
        if op == "/":
            ans = str(q)
        else:
            ans = str(a - b * q)      # C-style remainder: it has the sign of a
    print(ans)                                       # viz: print


main()
