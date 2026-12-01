import sys

out = []


def main():
    data = sys.stdin.read().split()
    t = int(data[0])
    pos = 1
    for _ in range(t):
        num = data[pos]  # the number stays a string: it can have 10^5 digits
        k = int(data[pos + 1])
        pos += 2
        # A number and its digit sum leave the same remainder when divided by 3 or 9.
        s = sum(int(ch) for ch in num)                                         # viz: sum
        r = s % k
        steps = min(r, k - r)
        out.append(str(steps))                                                 # viz: answer
    sys.stdout.write("\n".join(out) + "\n")


main()
