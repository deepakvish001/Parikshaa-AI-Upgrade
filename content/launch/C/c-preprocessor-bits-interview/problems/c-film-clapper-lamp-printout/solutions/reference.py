import sys


def main():
    data = sys.stdin.read().split()
    done = 0
    out = []
    for c in range(int(data[0])):
        lamps, n = int(data[1 + 2 * c]), int(data[2 + 2 * c])
        phase = done % 8
        done += n
        trail = [(lamps, 0)]
        seen = {(lamps, phase): 0}
        lit = 0
        step = 0
        while step < n:
            lamps = lamps ^ (1 << phase)
            phase = (phase + 1) % 8
            if lamps >= 128:
                lamps ^= 3
            step += 1
            lit += bin(lamps).count("1")
            trail.append((lamps, lit))
            if (lamps, phase) in seen:
                first = seen[(lamps, phase)]
                size = step - first
                loops, extra = divmod(n - first, size)
                per = lit - trail[first][1]
                lit = trail[first][1] + loops * per + trail[first + extra][1] - trail[first][1]
                lamps = trail[first + extra][0]
                break
            seen[(lamps, phase)] = step
        out.append(f"{lamps} {lit}")
    print("\n".join(out))


main()
