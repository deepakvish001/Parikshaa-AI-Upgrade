import sys


def main():
    data = sys.stdin.read().split("\n")
    q = int(data[0])
    caps = {"1": 4, "2": 4, "3": 2}
    wards = {"1": [], "2": [], "3": []}
    for line in data[1:q + 1]:
        part = line.split()
        line_of = wards[part[0]]
        cap = caps[part[0]]
        if part[1] == "A":
            ok = len(line_of) < cap
            if ok:
                line_of.append(part[2])
            print("YES" if ok else "NO", cap - len(line_of))
        else:
            who = line_of.pop(0) if line_of else "EMPTY"
            print(who, cap - len(line_of))


main()
