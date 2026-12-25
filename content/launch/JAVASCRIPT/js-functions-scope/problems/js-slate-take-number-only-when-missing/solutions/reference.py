import sys


def main():
    data = sys.stdin.read().split()
    pos = 1
    counts = [{}, {}]
    asked = [0, 0]
    out = []
    for _ in range(int(data[0])):
        unit = int(data[pos]) - 1
        k = int(data[pos + 1])
        args = data[pos + 2:pos + 2 + k]
        pos += 2 + k
        scene = args[0]
        take = args[1] if k >= 2 else "-"
        label = args[2] if k >= 3 else "-"
        if take == "-":
            counts[unit][scene] = counts[unit].get(scene, 0) + 1
            asked[unit] += 1
            take = str(counts[unit][scene])
        if label == "-":
            label = scene + "/" + take
        out.append(label + " take=" + take)
    out.append(f"{asked[0]} {asked[1]}")
    print("\n".join(out))


main()
