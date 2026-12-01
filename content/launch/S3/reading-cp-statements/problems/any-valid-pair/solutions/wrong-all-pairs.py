import sys


# Bug: correct, but tries every pair i < j. With no valid pair in a test of n = 80000 it
# checks n * (n - 1) / 2 = 3.2 * 10^9 pairs.
def main():
    data = sys.stdin.buffer.read().split()
    t = int(data[0])
    pos = 1
    res = []
    for _ in range(t):
        n, x = int(data[pos]), int(data[pos + 1])
        a = [int(v) for v in data[pos + 2:pos + 2 + n]]
        pos += 2 + n
        ans = "-1"
        for i in range(n):
            ai = a[i]
            for j in range(i + 1, n):
                if ai + a[j] == x:
                    ans = f"{i + 1} {j + 1}"
                    break
            if ans != "-1":
                break
        res.append(ans)
    sys.stdout.write("\n".join(res) + "\n")


main()
