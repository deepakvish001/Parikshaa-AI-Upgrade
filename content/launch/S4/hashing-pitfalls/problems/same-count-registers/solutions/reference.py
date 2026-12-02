import sys


def main():
    data = sys.stdin.buffer.read().split()
    n = int(data[0])
    a = [int(x) for x in data[1:1 + n]]
    m = int(data[1 + n])
    b = [int(x) for x in data[2 + n:2 + n + m]]
    # 1 map of differences: +1 for every token entry, -1 for every plate entry.
    diff = {}
    for x in a:
        diff[x] = diff.get(x, 0) + 1  # viz: add
    for x in b:
        diff[x] = diff.get(x, 0) - 1  # viz: sub
    # A roll number is fine when its difference is back to 0. Keep the smallest one that is not.
    smallest = -1
    for x in diff:
        if diff[x] != 0 and (smallest == -1 or x < smallest):
            smallest = x  # viz: differ
    if smallest == -1:
        sys.stdout.write("YES\n")
    else:
        sys.stdout.write(f"NO {smallest}\n")


main()
