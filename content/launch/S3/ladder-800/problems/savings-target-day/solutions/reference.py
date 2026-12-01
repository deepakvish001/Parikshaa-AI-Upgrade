import sys

out = []


def main():
    data = sys.stdin.buffer.read().split()
    t = int(data[0])
    pos = 1
    for _ in range(t):
        n, s = int(data[pos]), int(data[pos + 1])
        a = data[pos + 2:pos + 2 + n]
        b = data[pos + 2 + n:pos + 2 + 2 * n]
        pos += 2 + 2 * n
        diya, aarav = 0, s
        day = -1
        for i in range(n):
            diya, aarav = diya + int(a[i]), aarav + int(b[i])                  # viz: day
            # "catches up" means at least as much: >=, not >
            if diya >= aarav:
                day = i + 1
                break
        out.append(str(day))                                                   # viz: answer
    sys.stdout.write("\n".join(out) + "\n")


main()
