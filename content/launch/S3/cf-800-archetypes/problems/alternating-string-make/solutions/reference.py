import sys

out = []


def main():
    data = sys.stdin.buffer.read().split()
    t = int(data[0])
    for k in range(t):
        x = int(data[1 + 2 * k])  # how many 'a'
        y = int(data[2 + 2 * k])  # how many 'b'
        d = x - y                                                              # viz: diff
        if d > 1 or d < -1:
            ans = "NO"
        else:
            first, second = ("a", "b") if x >= y else ("b", "a")  # the bigger count starts
            n = x + y
            ans = "YES\n" + (first + second) * (n // 2) + (first if n % 2 == 1 else "")
        out.append(ans)                                                        # viz: answer
    sys.stdout.write("\n".join(out) + "\n")


main()
