import sys


def main():
    lines = sys.stdin.read().split("\n")
    q = int(lines[0])
    records = []
    for i in range(1, q + 1):
        part = lines[i].split()
        if part[0] == "1":
            records.append((part[1], part[2]))
        elif part[0] == "2":
            rolls = [r for h, r in records if h == part[1]]
            print(" ".join(rolls) if rolls else "none")
        elif part[0] == "3":
            for j in range(len(records) - 1, -1, -1):
                if records[j][0] == part[1]:
                    del records[j]
                    break
        else:
            names = sorted(set(h for h, r in records))
            text = [name + ":" + str(sum(1 for h, r in records if h == name)) for name in names]
            print(" ".join(text) if text else "none")
    print("done")


main()
