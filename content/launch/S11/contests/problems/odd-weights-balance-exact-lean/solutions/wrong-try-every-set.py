import sys


def main():
    data = sys.stdin.read().split()
    for case in range(int(data[0])):
        n, d = int(data[2 * case + 1]), int(data[2 * case + 2])
        made = {0: []}
        for i in range(n):
            w = 2 * i + 1
            for total, chosen in list(made.items()):
                made.setdefault(total + w, chosen + [i])
        found = None
        for total, chosen in made.items():
            if total - (n * n - total) == d:
                found = chosen
                break
        if found is None:
            print("-1")
        else:
            print("".join("L" if i in found else "R" for i in range(n)))


main()
