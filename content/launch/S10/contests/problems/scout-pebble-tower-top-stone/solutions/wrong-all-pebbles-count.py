def main():
    data = sys.stdin.read().split()
    q = int(data[1])
    row = data[2]
    ones = [0]
    for c in row:
        ones.append(ones[-1] + int(c))
    print("".join(str((ones[int(data[4 + 2 * k])] - ones[int(data[3 + 2 * k]) - 1]) % 2) for k in range(q)))


import sys

main()
