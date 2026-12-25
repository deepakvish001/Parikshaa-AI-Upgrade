import sys


def read_amount(text):
    try:
        return int(text) or None
    except ValueError:
        return None


def main():
    rows = sys.stdin.read().split("\n")
    total = 0
    bad = 0
    for i in range(int(rows[0])):
        value = read_amount(rows[i + 1])
        if value is None:
            bad += 1
            print("bad")
        else:
            total += value
            print(value)
    print("total", total, "bad", bad)


main()
