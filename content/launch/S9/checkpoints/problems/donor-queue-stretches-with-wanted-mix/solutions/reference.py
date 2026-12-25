import sys


def wanted_stretches(s, x, y, z):
    w = (x, y, z)
    r = 0
    while w[r] == 0:
        r += 1
    g, h = [i for i in range(3) if i != r]
    count = [0, 0, 0]
    seen = {(0, 0): 1}
    total = 0
    for letter in s:
        count["OAB".index(letter)] += 1
        key = (count[g] * w[r] - count[r] * w[g], count[h] * w[r] - count[r] * w[h])
        total += seen.get(key, 0)  # viz: match
        seen[key] = seen.get(key, 0) + 1
    return total


def main():
    data = sys.stdin.read().split()
    x, y, z = int(data[1]), int(data[2]), int(data[3])
    print(wanted_stretches(data[4], x, y, z))


main()
