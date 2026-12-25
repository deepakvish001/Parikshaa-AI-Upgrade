import sys


def main():
    data = sys.stdin.read().split()
    n, x, y, z = (int(v) for v in data[:4])
    w = (x, y, z)
    s = data[4]
    size = x + y + z
    r = 0
    while w[r] == 0:
        r += 1
    g, h = [i for i in range(3) if i != r]
    count = [0, 0, 0]
    seen = {(0, 0, 0): 1}
    total = 0
    for letter in s:
        count["OAB".index(letter)] += 1
        key = (count[g] * w[r] - count[r] * w[g], count[h] * w[r] - count[r] * w[h], count[r] % w[r])
        total += seen.get(key, 0)
        seen[key] = seen.get(key, 0) + 1
    print(total)


main()
