import sys


def main():
    d = sys.stdin.read().split()
    made = []
    out = []
    for path in d[1:]:
        parts = path.split("/")
        count = 0
        for k in range(len(parts)):
            folder = parts[:k + 1]
            if folder not in made:
                made.append(folder)
                count += 1
        out.append(count)
    print(*out)


main()
