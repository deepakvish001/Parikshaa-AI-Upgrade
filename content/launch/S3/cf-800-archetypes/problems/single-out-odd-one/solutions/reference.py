import sys

out = []


def main():
    data = sys.stdin.buffer.read().split()
    t = int(data[0])
    pos = 1
    for tc in range(t):
        n = int(data[pos])
        a = [int(x) for x in data[pos + 1:pos + 1 + n]]
        pos += 1 + n
        # Among the first 3 weights at most 1 is the odd one, so 2 of them show the common weight.
        common = a[0] if a[0] == a[1] or a[0] == a[2] else a[1]                # viz: common
        for i in range(n):
            if a[i] != common:
                out.append(str(i + 1))                                         # viz: found
                break
    sys.stdout.write("\n".join(out) + "\n")


main()
