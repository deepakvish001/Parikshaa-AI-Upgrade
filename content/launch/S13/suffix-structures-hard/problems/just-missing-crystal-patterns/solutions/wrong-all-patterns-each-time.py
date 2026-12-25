import sys


def main():
    data = sys.stdin.read().split()
    n, k, s = int(data[0]), int(data[1]), data[2]
    letters = [chr(97 + i) for i in range(k)]
    seen = {""}
    for end in range(1, n + 1):
        for start in range(end):
            seen.add(s[start:end])
        beads = 0
        for word in seen:
            for x in letters:
                longer = word + x
                if longer not in seen and longer[1:] in seen:
                    beads += len(longer)
        print(beads)


main()
