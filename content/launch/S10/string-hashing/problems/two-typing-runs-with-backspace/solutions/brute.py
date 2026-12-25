import sys


def main():
    data = sys.stdin.read().split()
    n, q, keys = int(data[0]), int(data[1]), data[2]

    def run(l, r):
        text = []
        for key in keys[l - 1:r]:
            if key != "-":
                text.append(key)
            elif text:
                text.pop()
        return text

    for k in range(q):
        l1, r1, l2, r2 = map(int, data[3 + 4 * k: 7 + 4 * k])
        same = 0
        for a, b in zip(run(l1, r1), run(l2, r2)):
            if a != b:
                break
            same += 1
        print(same)


main()
