import sys


def add_strings(a, b):
    # Add two numbers given as digit strings, from the right, with a carry.
    # r holds the digits of the sum in reverse order; it is cut and reversed once at the end.
    i = len(a) - 1
    j = len(b) - 1
    carry = 0
    r = ""
    while i >= 0 or j >= 0 or carry > 0:
        d = carry
        if i >= 0:
            d += ord(a[i]) - ord("0")
            i -= 1
        if j >= 0:
            d += ord(b[j]) - ord("0")
            j -= 1
        r += chr(ord("0") + d % 10)  # viz: digit
        carry = d // 10
    end = len(r)
    while end > 1 and r[end - 1] == "0":
        end -= 1
    return r[:end][::-1]


def main():
    data = sys.stdin.read().split()
    t = int(data[0])
    out = []
    for k in range(t):
        a = data[1 + 2 * k]
        b = data[2 + 2 * k]
        answer = add_strings(a, b)
        out.append(answer)  # viz: print
    sys.stdout.write("\n".join(out) + "\n")


main()
