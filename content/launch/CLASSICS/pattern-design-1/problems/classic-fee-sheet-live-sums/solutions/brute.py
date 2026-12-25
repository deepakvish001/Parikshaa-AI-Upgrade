import sys


def cells_of(ref):
    ends = ref.split(":")
    first, last = ends[0], ends[-1]
    for row in range(int(first[1:]), int(last[1:]) + 1):
        for col in range(ord(first[0]), ord(last[0]) + 1):
            yield chr(col) + str(row)


def main():
    lines = sys.stdin.read().split("\n")
    value, formula = {}, {}
    for line in lines[1:int(lines[0]) + 1]:
        words = line.split()
        name = words[1]
        if words[0] == "get":
            print(value.get(name, 0))
            continue
        if words[0] == "set":
            formula.pop(name, None)
            value[name] = int(words[2])
        else:
            formula[name] = [cell for ref in words[3:] for cell in cells_of(ref)]
        moved = True
        while moved:
            moved = False
            for target, parts in formula.items():
                total = sum(value.get(part, 0) for part in parts)
                if value.get(target, 0) != total:
                    value[target] = total
                    moved = True


main()
