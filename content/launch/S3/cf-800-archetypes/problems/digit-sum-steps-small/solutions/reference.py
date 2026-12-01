import sys

out = []


def main():
    data = sys.stdin.buffer.read().split()
    t = int(data[0])
    for i in range(1, t + 1):
        s = int(data[i])
        # 9 + 8 + ... + 1 + 0 = 45 is the largest sum with all digits different.
        if s > 45:
            out.append("-1")
            continue
        # Greedy: take the biggest unused digit while it fits, then the remainder.
        digits = []
        rem = s
        d = 9
        while rem > 0:
            take = min(d, rem)
            digits.append(take)                                                # viz: take
            rem -= take
            d -= 1
        digits.reverse()
        out.append("".join(str(x) for x in digits))                           # viz: answer
    sys.stdout.write("\n".join(out) + "\n")


main()
