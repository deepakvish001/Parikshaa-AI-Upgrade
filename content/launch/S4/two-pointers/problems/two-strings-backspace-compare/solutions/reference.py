import sys


def main():
    data = sys.stdin.buffer.read().split()
    t = int(data[0])
    out = []
    for k in range(t):
        a = list(data[1 + 2 * k].decode())   # Ravi's keys
        b = list(data[2 + 2 * k].decode())   # Meena's keys
        i, j = len(a) - 1, len(b) - 1   # walk both logs from the back
        equal = True
        while True:
            # move i left to the last letter of a that survives: skip_a counts '#' still to apply
            skip_a = 0
            while i >= 0:
                if a[i] == "#":
                    skip_a += 1
                elif skip_a > 0:
                    skip_a -= 1
                else:
                    break
                i -= 1
            skip_b = 0
            while j >= 0:
                if b[j] == "#":
                    skip_b += 1
                elif skip_b > 0:
                    skip_b -= 1
                else:
                    break
                j -= 1
            if i < 0 or j < 0:
                equal = i < 0 and j < 0   # viz: end
                break
            if a[i] != b[j]:
                equal = False   # viz: differ
                break
            i -= 1   # viz: match
            j -= 1
        out.append("YES" if equal else "NO")
    sys.stdout.write("\n".join(out) + "\n")


main()
