import sys

out = []


def main():
    data = sys.stdin.buffer.read().split()
    t = int(data[0])
    pos = 1
    for _ in range(t):
        x, p = int(data[pos]), int(data[pos + 1])
        pos += 2
        ans = "-1"
        # The perimeter is 2 * (a + b), so an odd p has no answer.
        if p % 2 == 0:
            q = p // 2
            # Only 100 values of a are possible: try them all. b is then fixed by a + b = q.
            for a in range(1, 101):
                b = q - a
                if b < a:
                    break
                if b <= 100:
                    area = a * b                                               # viz: check
                    if area == x:
                        ans = f"{a} {b}"
                        break
        out.append(ans)                                                        # viz: answer
    sys.stdout.write("\n".join(out) + "\n")


main()
