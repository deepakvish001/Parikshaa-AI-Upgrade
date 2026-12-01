import sys

out = []


def main():
    data = sys.stdin.buffer.read().split()
    n = int(data[0])
    t = list(data[1].decode())
    changes = 0
    # Pair position i with its mirror j. A pair that differs needs exactly 1 change, and the
    # smaller letter of the 2 makes the smallest result. Equal pairs and the middle stay.
    for i in range(n // 2):
        j = n - 1 - i
        same = t[i] == t[j]                                                    # viz: pair
        if not same:
            t[i] = t[j] = min(t[i], t[j])
            changes += 1                                                       # viz: fix
    out.append(str(changes))
    out.append("".join(t))
    sys.stdout.write("\n".join(out) + "\n")


main()
