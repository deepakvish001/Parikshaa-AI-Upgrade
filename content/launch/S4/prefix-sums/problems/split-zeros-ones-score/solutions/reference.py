import sys


def main():
    data = sys.stdin.buffer.read().split()
    n = int(data[0])
    s = list(data[1].decode())
    # Cut after p mangoes: zeros_left = raw mangoes in s[1..p], ones_right = ripe ones in s[p+1..n].
    ones_right = s.count("1")
    zeros_left = 0
    best, best_cut = -1, 0
    for p in range(1, n):
        if s[p - 1] == "0":
            zeros_left += 1
        else:
            ones_right -= 1
        score = zeros_left + ones_right   # viz: cut
        if score > best:
            best, best_cut = score, p   # viz: better
    print(best, best_cut)


main()
