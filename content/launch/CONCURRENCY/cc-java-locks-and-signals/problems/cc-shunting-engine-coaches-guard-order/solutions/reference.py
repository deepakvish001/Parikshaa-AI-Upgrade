import sys


def main():
    data = list(map(int, sys.stdin.read().split()))
    coach = 0
    for i in range(1, data[0] + 1):
        parts = [f"E{i}"]
        for _ in range(data[i]):
            coach += 1
            parts.append(f"C{coach}")
        parts.append(f"G{i}")
        print(" ".join(parts))


main()
