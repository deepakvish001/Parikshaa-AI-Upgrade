import sys


def main():
    lines = sys.stdin.read().split("\n")
    n, q = map(int, lines[0].split())
    people = lines[1].split()
    for line in lines[2:q + 2]:
        part = line.split()
        if part[0] == "R":
            if people:
                s = int(part[1]) % len(people)
                if s:
                    people = people[len(people) - s:] + people[:len(people) - s]
        elif part[0] == "D":
            people = people[1:]
        elif part[0] == "J":
            people = people + [part[1]]
        else:
            print(people[0] if people else "-")
    print(" ".join(people) if people else "-")


main()
