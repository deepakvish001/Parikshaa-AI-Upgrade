import sys


def main():
    data = sys.stdin.read().split()
    pos = 1
    for _ in range(int(data[0])):
        n, k = int(data[pos]), int(data[pos + 1])
        pos += 2
        now = {}
        for _ in range(n):
            now[data[pos]] = (data[pos + 1], int(data[pos + 2]))
            pos += 3
        here = [(-score, name) for name, (status, score) in now.items() if status == "in"]
        allowed = sorted({s for s, _ in here})[:k]
        chosen = sorted(x for x in here if x[0] in allowed)
        print(" ".join(f"{name}:{-s}" for s, name in chosen) if chosen else "none")


main()
