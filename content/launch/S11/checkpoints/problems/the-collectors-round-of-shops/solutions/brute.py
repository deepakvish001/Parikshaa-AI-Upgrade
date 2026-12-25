import sys


def main():
    data = sys.stdin.read().split()
    n = int(data[0])
    money = [int(x) for x in data[1:]]
    out = []
    for start in range(n):
        bag, done = 0, 0
        while done < n:
            bag += money[(start + done) % n]
            if bag < 0:
                break
            done += 1
        out.append(done)
    print(*out)


main()
