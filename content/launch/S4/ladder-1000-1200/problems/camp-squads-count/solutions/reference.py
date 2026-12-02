import sys


def main():
    data = sys.stdin.buffer.read().split()
    t = int(data[0])
    pos = 1
    out = []
    for _ in range(t):
        n, x = int(data[pos]), int(data[pos + 1])
        pos += 2
        s = sorted((int(v) for v in data[pos:pos + n]), reverse=True)
        pos += n
        # Strongest first. The player just added is always the weakest of the squad being
        # built, so the squad is ready as soon as size * (this skill) >= x. Close it then:
        # a bigger squad would only use up players that could start the next one.
        squads = 0
        size = 0
        for v in s:
            size += 1  # viz: join
            if size * v >= x:
                squads += 1
                size = 0  # viz: squad
        out.append(squads)
    sys.stdout.write("\n".join(map(str, out)) + "\n")


main()
