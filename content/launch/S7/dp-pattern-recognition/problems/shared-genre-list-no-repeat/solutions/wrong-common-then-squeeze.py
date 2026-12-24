import sys


def main():
    a, b = sys.stdin.read().split()
    row = [""] * (len(b) + 1)
    for x in a:
        new = [""]
        for j, y in enumerate(b, 1):
            if x == y:
                new.append(row[j - 1] + x)
            else:
                new.append(row[j] if len(row[j]) >= len(new[j - 1]) else new[j - 1])
        row = new
    s = row[-1]
    print(sum(1 for i in range(len(s)) if i == 0 or s[i] != s[i - 1]))


main()
