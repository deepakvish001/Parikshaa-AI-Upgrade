import sys

VOWELS = set("aeiou")
out = []


def main():
    data = sys.stdin.read().split()
    t = int(data[0])
    for w in range(1, t + 1):
        s = data[w]
        # Everything is set back to 0 for every word.
        blocks = 0
        best = 0
        cur = 0
        for i, ch in enumerate(s):
            if ch in VOWELS:
                cur += 1
                if cur == 1:
                    blocks += 1                                                # viz: start
                if cur > best:
                    best = cur
            else:
                cur = 0
        out.append(f"{blocks} {best}")                                         # viz: answer
    sys.stdout.write("\n".join(out) + "\n")


main()
