import sys


def main():
    lines = sys.stdin.read().split("\n")
    for i in range(1, int(lines[0]) + 1):
        parts = lines[i].split()
        k, broken, fail = int(parts[0]), int(parts[1]), int(parts[2])
        names = parts[3:]
        opened = names[:broken - 1] if broken else names
        log = ["+" + x for x in opened]
        if not broken:
            log.append("work")
        log += ["-" + x for x in reversed(opened)]
        if broken:
            log += ["error", "broken", names[broken - 1]]
        elif fail:
            log += ["error", "work", "failed"]
        print(" ".join(log))


main()
