import sys

out = []


def main():
    data = sys.stdin.buffer.read().split()
    n = int(data[0])
    a = sorted(map(int, data[1:1 + n]))
    # Walk down from the longest rod. The first rod that is shorter than the 2 rods just below it
    # added together is the longest side of the answer, and those 2 rods are the other sides.
    for i in range(n - 1, 1, -1):
        x, y, z = a[i - 2], a[i - 1], a[i]
        ok = x + y > z                                                         # viz: check
        if ok:
            out.append("YES")
            out.append(f"{x} {y} {z}")                                         # viz: found
            break
    if not out:
        out.append("NO")
    sys.stdout.write("\n".join(out) + "\n")


main()
