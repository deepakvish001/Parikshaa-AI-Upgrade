import sys

out = []


def main():
    data = sys.stdin.buffer.read().split()
    t = int(data[0])
    pos = 1
    for _ in range(t):
        n = int(data[pos])
        a = data[pos + 1:pos + 1 + n]
        pos += 1 + n
        # flat: the lowest allowed height so far for a ramp (non-decreasing).
        # step: the lowest allowed height so far for stairs (strictly increasing).
        flat = int(a[0])
        step = flat
        cost_flat = 0
        cost_step = 0
        for i in range(1, n):
            h = int(a[i])
            flat = max(h, flat)          # equal to the previous slab is allowed
            step = max(h, step + 1)      # must be at least 1 higher than the previous
            cost_flat += flat - h
            cost_step += step - h                                              # viz: slab
        out.append(f"{cost_flat} {cost_step}")                                 # viz: answer
    sys.stdout.write("\n".join(out) + "\n")


main()
