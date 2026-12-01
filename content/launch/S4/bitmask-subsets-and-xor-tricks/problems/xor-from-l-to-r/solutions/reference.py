import sys


def xor_upto(n):
    # f(n) = 0 ^ 1 ^ 2 ^ ... ^ n. It follows a cycle of length 4 in n mod 4.
    m = n % 4
    if m == 0:
        res = n
    elif m == 1:
        res = 1
    elif m == 2:
        res = n + 1
    else:
        res = 0
    return res  # viz: upto


def main():
    data = sys.stdin.buffer.read().split()
    q = int(data[0])
    out = []
    for k in range(q):
        l, r = int(data[1 + 2 * k]), int(data[2 + 2 * k])
        # f(l - 1) holds 1 .. l - 1, and XOR cancels them out of f(r). f(0) = 0.
        ans = xor_upto(r) ^ xor_upto(l - 1)  # viz: answer
        out.append(str(ans))
    sys.stdout.write("\n".join(out) + "\n")


main()
