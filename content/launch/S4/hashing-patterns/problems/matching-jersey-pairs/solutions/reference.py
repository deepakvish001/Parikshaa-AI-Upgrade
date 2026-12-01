import sys


def main():
    data = sys.stdin.buffer.read().split()
    n = int(data[0])
    a = [int(x) for x in data[1:1 + n]]
    # cnt[x] = how many earlier students wear number x. Python ints never overflow.
    cnt = {}
    pairs = 0
    for j in range(n):
        x = a[j]
        c = cnt.get(x, 0)
        if c == 0:
            cnt[x] = 1  # viz: new
        else:
            # Count first: student j clashes with each of the c earlier students ...
            pairs += c
            # ... then add: student j is now one of the earlier students for the rest.
            cnt[x] = c + 1  # viz: repeat
    sys.stdout.write(f"{pairs}\n")


main()
