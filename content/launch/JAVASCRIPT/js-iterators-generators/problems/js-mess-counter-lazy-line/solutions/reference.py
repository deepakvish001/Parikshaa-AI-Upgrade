import sys


def main():
    lines = sys.stdin.read().split("\n")
    n = int(lines[0])
    tokens = list(map(int, lines[1].split()))
    m = int(lines[2])
    stages = [lines[3 + i].split() for i in range(m)]
    w = int(lines[3 + m])
    counts = [0] * m
    out = []
    pulled = 0
    given = 0

    def closed():
        return any(s[0] == "take" and counts[i] >= int(s[1]) for i, s in enumerate(stages))

    while given < w and pulled < n and not closed():
        value = tokens[pulled]
        pulled += 1
        passed = True
        for i, s in enumerate(stages):
            if s[0] == "add":
                value += int(s[1])
            elif s[0] == "times":
                value *= int(s[1])
            elif s[0] == "keep":
                if value % int(s[1]) != int(s[2]):
                    passed = False
                    break
            else:
                counts[i] += 1
        if passed:
            out.append(f"{value} {pulled}")
            given += 1
    out.append(f"pulled {pulled}")
    print("\n".join(out))


main()
