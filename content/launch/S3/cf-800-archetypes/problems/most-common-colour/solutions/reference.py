import sys

out = []


def main():
    data = sys.stdin.buffer.read().split()
    t = int(data[0])
    pos = 1
    for tc in range(t):
        n = int(data[pos])
        c = sorted(int(x) for x in data[pos + 1:pos + 1 + n])
        pos += 1 + n
        # After sorting, equal colours sit together: count each run of equal values.
        top = 0
        ways = 0
        run = 0
        for i in range(n):
            run += 1
            if i + 1 == n or c[i + 1] != c[i]:
                if run > top:
                    top, ways = run, 1                                         # viz: new-top
                elif run == top:
                    ways += 1                                                  # viz: tie
                run = 0
        out.append(f"{n - top} {ways}")                                        # viz: answer
    sys.stdout.write("\n".join(out) + "\n")


main()
