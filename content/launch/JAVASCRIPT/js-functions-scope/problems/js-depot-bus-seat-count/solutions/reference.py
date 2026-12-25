import sys


def main():
    data = list(map(int, sys.stdin.read().split()))
    seats, q = data[0], data[1]
    people = 0
    for i in range(q):
        kind, k = data[2 + 2 * i], data[3 + 2 * i]
        if kind == 1:
            if seats - people >= k:
                people += k
                print("yes", people)
            else:
                print("no", people)
            continue
        if kind == 2:
            people -= min(people, k)
        else:
            people = 0
        print(people)
    print("locked")


main()
