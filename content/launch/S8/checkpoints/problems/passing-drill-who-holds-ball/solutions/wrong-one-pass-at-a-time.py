import sys


def main():
    data = sys.stdin.read().split()
    at, k = int(data[1]), int(data[2])
    to = [0] + [int(x) for x in data[3:]]
    held = {at}
    done = 0
    while done < k:
        at = to[at]
        held.add(at)
        done += 1
    print(at, len(held))


main()
