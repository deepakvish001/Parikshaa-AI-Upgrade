import sys


def farthest_camp(h, ropes, energy):
    # Wrong: uses the ropes on the first climbs it meets, then pays with energy.
    # A small early climb wastes a rope that a big later climb needed.
    for i in range(len(h) - 1):
        d = h[i + 1] - h[i]
        if d <= 0:
            continue
        if ropes > 0:
            ropes -= 1
        else:
            energy -= d
            if energy < 0:
                return i
    return len(h) - 1


def main():
    data = sys.stdin.buffer.read().split()
    t = int(data[0])
    pos = 1
    out = []
    for _ in range(t):
        n, k, e = int(data[pos]), int(data[pos + 1]), int(data[pos + 2])
        pos += 3
        h = [int(x) for x in data[pos:pos + n]]
        pos += n
        out.append(str(farthest_camp(h, k, e)))
    sys.stdout.write("\n".join(out) + "\n")


main()
