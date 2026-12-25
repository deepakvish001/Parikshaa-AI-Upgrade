import sys


def main():
    data = sys.stdin.read().split()
    rows, cols = int(data[0]), int(data[1])
    speed = [int(x) for x in data[2:5]]
    flat = "".join(data[5:])
    starts = [flat.index(name) for name in "ABC"]
    best = None
    for target in range(len(flat)):
        if flat[target] == "#":
            continue
        steps = []
        for k in range(3):
            if speed[k] > 1 and flat[target] == "-":
                steps.append(-1)
                continue
            d = {target: 0}
            queue = [target]
            for x in queue:
                r, c = divmod(x, cols)
                for y, inside in ((x - cols, r > 0), (x + cols, r < rows - 1), (x - 1, c > 0), (x + 1, c < cols - 1)):
                    if inside and y not in d and flat[y] != "#" and (speed[k] == 1 or flat[y] != "-"):
                        d[y] = d[x] + 1
                        queue.append(y)
            steps.append(d.get(starts[k], -1))
        if min(steps) < 0:
            continue
        minutes = max((steps[k] + speed[k] - 1) // speed[k] for k in range(3))
        key = (minutes, sum(steps), target)
        if best is None or key < best:
            best = key
    if best is None:
        print(-1)
    else:
        print(best[0], best[2] // cols + 1, best[2] % cols + 1)


main()
