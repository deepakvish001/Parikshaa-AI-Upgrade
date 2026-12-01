import sys

out = []
# x <= 10^12, so b^3 < 10^12 and b <= 9999: 10^4 cubes are enough.
CUBES = {b * b * b for b in range(1, 10001)}


def main():
    data = sys.stdin.buffer.read().split()
    t = int(data[0])
    for i in range(1, t + 1):
        x = int(data[i])
        count = 0
        a = 1
        # a <= b means a^3 <= x - a^3, that is 2 * a^3 <= x: the bound includes a = b.
        while 2 * a * a * a <= x:
            rest = x - a * a * a
            if rest in CUBES:
                count += 1                                                     # viz: found
            a += 1
        out.append(str(count))                                                 # viz: answer
    sys.stdout.write("\n".join(out) + "\n")


main()
