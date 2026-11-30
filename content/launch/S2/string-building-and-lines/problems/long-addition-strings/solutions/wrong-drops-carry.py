import sys


# Wrong: the loop runs only while a digit is left (no "or carry > 0"), so the carry
# out of the leftmost column is lost: 999 + 1 gives 000, printed as 0 instead of 1000.
def add_strings(a, b):
    i, j, carry = len(a) - 1, len(b) - 1, 0
    r = []
    while i >= 0 or j >= 0:
        d = carry
        if i >= 0:
            d += ord(a[i]) - 48
            i -= 1
        if j >= 0:
            d += ord(b[j]) - 48
            j -= 1
        r.append(chr(48 + d % 10))
        carry = d // 10
    while len(r) > 1 and r[-1] == "0":
        r.pop()
    return "".join(reversed(r))


data = sys.stdin.read().split()
t = int(data[0])
sys.stdout.write("\n".join(add_strings(data[1 + 2 * k], data[2 + 2 * k]) for k in range(t)) + "\n")
