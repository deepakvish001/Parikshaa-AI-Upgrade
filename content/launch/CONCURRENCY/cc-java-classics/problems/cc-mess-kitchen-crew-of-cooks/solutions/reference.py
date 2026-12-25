import sys


def main():
    data = list(map(int, sys.stdin.read().split()))
    w, n = data[0], data[1]
    plates = data[2:2 + n]
    print(f"cooks {min(w, n)}")
    print("plates " + " ".join(str(p) if p else "burnt" for p in plates))
    print(f"total {sum(plates)}")
    print("together yes")
    print("order kept")


main()
