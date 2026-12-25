import sys


def main():
    lines = sys.stdin.read().split("\n")
    n = int(lines[0])
    width = {"char": 1, "short": 2, "int": 4, "double": 8}
    members = []
    for line in lines[1:n + 1]:
        name, kind, count = line.split()
        members.append((name, width[kind], width[kind] * int(count)))

    def layout(ms):
        end = 0
        offsets = []
        for _, a, size in ms:
            start = end + (-end) % a
            offsets.append(start)
            end = start + size
        top = max(a for _, a, _ in ms)
        return end + (-end) % top, offsets

    before = layout(members)[0]
    tight = sorted(members, key=lambda m: -m[1])
    after, offsets = layout(tight)
    print(before, after)
    print("\n".join(f"{m[0]} {o}" for m, o in zip(tight, offsets)))


main()
