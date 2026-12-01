import sys

out = []


def main():
    data = sys.stdin.buffer.read().split()
    n = int(data[0])
    L = int(data[1])
    # Python integers never overflow, so a * b is exact even near 4 * 10^18.
    yes = 0
    for i in range(1, n + 1):
        a = int(data[2 * i])
        b = int(data[2 * i + 1])
        p = a * b
        ans = "YES" if p <= L else "NO"
        if ans == "YES":
            yes += 1
        out.append(ans)                                                        # viz: check
    out.append(str(yes))                                                       # viz: count
    sys.stdout.write("\n".join(out) + "\n")


main()
