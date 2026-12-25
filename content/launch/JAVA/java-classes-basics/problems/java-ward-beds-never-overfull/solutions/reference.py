import sys


def main():
    data = list(map(int, sys.stdin.read().split()))
    beds = [data[0], data[1]]
    full = [0, 0]
    for i in range(data[2]):
        t, w, k = data[3 + 3 * i: 6 + 3 * i]
        w -= 1
        target = full[w] + k if t == 1 else full[w] - k
        ok = k > 0 and 0 <= target <= beds[w]
        if ok:
            full[w] = target
        print("yes" if ok else "no", full[w])


main()
