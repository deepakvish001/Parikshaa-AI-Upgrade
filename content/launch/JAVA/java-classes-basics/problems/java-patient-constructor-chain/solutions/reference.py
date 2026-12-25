import sys


def main():
    lines = sys.stdin.read().split("\n")
    for i in range(1, int(lines[0]) + 1):
        part = lines[i].split()
        k = int(part[0])
        name = part[1]
        age = int(part[2]) if k >= 2 else -1
        ward = part[3] if k == 3 else "general"
        if age < 0 or age > 120:
            age = 0
        for word in ["full", "two", "one"][:4 - k]:
            print(word)
        print(name, age, ward)


main()
