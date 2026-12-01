import sys

# Turn the text into a real integer and try 0, 1, 2, ... steps up and down until a
# multiple of k appears. 0 counts as a multiple of k.
sys.set_int_max_str_digits(0)


def main():
    data = sys.stdin.read().split()
    t = int(data[0])
    pos = 1
    out = []
    for _ in range(t):
        n = int(data[pos])
        k = int(data[pos + 1])
        pos += 2
        d = 0
        while not ((n + d) % k == 0 or (n - d >= 0 and (n - d) % k == 0)):
            d += 1
        out.append(str(d))
    print("\n".join(out))


main()
