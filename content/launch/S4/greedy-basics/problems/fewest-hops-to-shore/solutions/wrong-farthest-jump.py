import sys

# Wrong greedy: from each stone, always jump as far as the stone allows. It can land on a stone with 0
# and get stuck, when a shorter jump would have reached a stone that throws much farther.


def main():
    data = sys.stdin.buffer.read().split()
    n = int(data[0])
    a = [int(x) for x in data[1:1 + n]]
    i, jumps = 0, 0
    while i < n - 1:
        if a[i] == 0:
            print(-1)
            return
        i = min(n - 1, i + a[i])
        jumps += 1
    print(jumps)


main()
