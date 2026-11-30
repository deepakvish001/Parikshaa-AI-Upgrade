import sys

MAXV = 10 ** 6
seen = [0] * (MAXV + 1)      # one table for all vans, made once
out = []


def stops(vals):
    count = 0
    for v in vals:
        if not seen[v]:
            seen[v] = 1
            count += 1                         # viz: new
    for v in vals:
        seen[v] = 0                            # viz: reset
    return count


def main():
    data = sys.stdin.buffer.read().split()
    t = int(data[0])
    pos = 1
    for _ in range(t):
        n = int(data[pos])
        vals = [int(x) for x in data[pos + 1:pos + 1 + n]]
        pos += 1 + n
        out.append(stops(vals))                # viz: answer
    sys.stdout.write("\n".join(map(str, out)) + "\n")


main()
