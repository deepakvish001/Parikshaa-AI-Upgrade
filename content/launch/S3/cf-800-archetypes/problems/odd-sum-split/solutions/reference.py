import sys

out = []


def main():
    data = sys.stdin.buffer.read().split()
    t = int(data[0])
    pos = 1
    for _ in range(t):
        n = int(data[pos])
        a = [int(x) for x in data[pos + 1:pos + 1 + n]]
        pos += 1 + n
        # x % 2 is 1 for every odd x in Python, also for negative x.
        odd = sum(1 for x in a if x % 2 != 0)                                  # viz: count
        # 2 odd sums add up to an even total, and each group needs 1 odd card.
        ok = odd >= 2 and odd % 2 == 0
        out.append("YES" if ok else "NO")                                      # viz: answer
    sys.stdout.write("\n".join(out) + "\n")


main()
