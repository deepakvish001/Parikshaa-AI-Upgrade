import sys


def main():
    data = sys.stdin.read().split()
    a = [int(x) for x in data[1:]]
    n = len(a)
    for start in range(n):
        step = 1
        while step < n and a[(start + step - 1) % n] <= a[(start + step) % n]:
            step += 1
        if step == n:
            print(a[start])
            return


main()
