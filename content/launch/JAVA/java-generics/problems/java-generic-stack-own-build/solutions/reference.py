import sys


def main():
    lines = sys.stdin.read().split("\n")
    q = int(lines[0])
    plates, chits = [], []
    for i in range(1, q + 1):
        part = lines[i].split()
        word = part[0]
        if word == "P":
            plates.append(part[1])
        elif word == "W":
            chits.append(part[1])
        elif word == "S":
            print(len(plates), len(chits))
        else:
            pile = plates if word[1] == "P" else chits
            if word[0] == "T":
                print(pile.pop() if pile else "none")
            else:
                d = int(part[1])
                print(pile[-d] if d <= len(pile) else "none")
    print(len(plates), len(chits))


main()
