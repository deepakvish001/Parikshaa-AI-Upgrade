import sys


def main():
    data = sys.stdin.read().split()
    n, r = int(data[0]), int(data[1])
    beep, opened = data[2], data[3]
    sizes = []
    for mask in range(1 << n):
        metal = [i for i in range(n) if mask >> i & 1]
        if any(opened[i] == "1" for i in metal):
            continue
        heard = "".join("1" if any(abs(i - j) <= r for j in metal) else "0" for i in range(n))
        if heard == beep:
            sizes.append(len(metal))
    if sizes:
        print(min(sizes), max(sizes))
    else:
        print(-1)


main()
