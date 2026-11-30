import sys


def gcd_of(a, b):
    # Euclid: gcd(a, b) = gcd(b, a % b), and gcd(a, 0) = a.
    while b != 0:
        a, b = b, a % b
    return a


def lcm_of(a, b):
    # Divide first, then multiply, so the middle value never passes the answer.
    return a // gcd_of(a, b) * b


def lcm_one_to(n):
    ans = 1
    for i in range(2, n + 1):
        ans = lcm_of(ans, i)  # viz: step
    return ans


def main():
    data = sys.stdin.buffer.read().split()
    t = int(data[0])
    out = []
    for k in range(t):
        n = int(data[1 + k])
        answer = lcm_one_to(n)
        out.append(str(answer))  # viz: print
    sys.stdout.write("\n".join(out) + "\n")


main()
