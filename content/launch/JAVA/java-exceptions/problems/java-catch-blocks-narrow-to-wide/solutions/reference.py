import sys


def main():
    data = list(map(int, sys.stdin.read().split()))
    labels = ["bad number", "bad number", "bad form", "bad form", "no such seat", "no such page", "no such page",
              "file missing", "file missing", "office shut", "office shut", "other fault", "other fault"]
    for i in range(data[0]):
        code, value = data[1 + 2 * i], data[2 + 2 * i]
        print("done " + str(value) if code == 0 else labels[code - 1])


main()
