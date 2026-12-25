import sys


def main():
    w = sys.stdin.read().split()
    floats = w[0]
    banned = w[2:]
    left = {}
    for ch in floats:
        left[ch] = left.get(ch, 0) + 1
    found = []

    def build(sofar):
        if len(sofar) == len(floats):
            found.append(sofar)
            return
        for ch in sorted(left):
            if left[ch] == 0:
                continue
            if sofar and sofar[-1] + ch in banned:
                continue
            left[ch] -= 1
            build(sofar + ch)
            left[ch] += 1

    build("")
    print(len(found))
    for line in found:
        print(line)


main()
