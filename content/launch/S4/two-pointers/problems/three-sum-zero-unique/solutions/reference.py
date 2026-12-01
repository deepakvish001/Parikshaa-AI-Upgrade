import sys


def main():
    data = sys.stdin.buffer.read().split()
    n = int(data[0])
    d = sorted(int(v) for v in data[1:1 + n])   # the changes, smallest first
    found = []
    for i in range(n - 2):
        if i > 0 and d[i] == d[i - 1]:
            continue   # this value was already the smallest of a triplet
        l, r = i + 1, n - 1
        while l < r:
            s = d[i] + d[l] + d[r]
            if s < 0:
                l += 1   # viz: up
            elif s > 0:
                r -= 1   # viz: down
            else:
                found.append(f"{d[i]} {d[l]} {d[r]}")   # viz: hit
                l += 1
                r -= 1
                while l < r and d[l] == d[l - 1]:
                    l += 1
                while l < r and d[r] == d[r + 1]:
                    r -= 1
    sys.stdout.write("\n".join([str(len(found))] + found) + "\n")


main()
