import sys

out = []


def main():
    data = sys.stdin.buffer.read().split()
    t = int(data[0])
    for i in range(1, t + 1):
        a = int(data[2 * i - 1])
        b = int(data[2 * i])
        d = b - a                                                              # viz: gap
        if d == 0:
            ans = 0
        elif d > 0:
            ans = 1 if d % 2 == 1 else 2  # 1 odd jump, or 2 odd jumps for an even gap
        elif d % 2 == 0:
            ans = -d // 2  # only drops of 2
        else:
            ans = 1 + (-d + 1) // 2  # 1 jump of +1 makes the gap even, then drops
        out.append(str(ans))                                                   # viz: answer
    sys.stdout.write("\n".join(out) + "\n")


main()
