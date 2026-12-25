import sys


def clean(i):
    return all(i % (d * d) != 0 for d in range(2, i) if d * d <= i)


def logs(m, settings):
    found = 1
    for i in settings:
        if i > m:
            break
        found += logs(m // i, settings)
    return found


def main():
    n = int(sys.stdin.readline())
    settings = [i for i in range(2, n + 1) if clean(i)]
    print(logs(n, settings) % 1000000007)


main()
