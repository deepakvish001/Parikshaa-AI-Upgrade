import sys


def main():
    data = sys.stdin.read().split()
    cap = int(data[1])
    low, high = [], []
    for i in range(2, len(data), 2):
        (low if int(data[i + 1]) <= cap else high).append(data[i])
    for label, names in (("budget", low), ("premium", high)):
        print(f"{label} {len(names)}: {', '.join(names) if names else '-'}")


main()
