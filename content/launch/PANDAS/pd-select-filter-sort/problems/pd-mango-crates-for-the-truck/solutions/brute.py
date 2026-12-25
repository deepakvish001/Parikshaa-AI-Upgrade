import sys


def main():
    text = sys.stdin.read().split("\n")
    at = 1
    for _ in range(int(text[0])):
        n, low, high = map(int, text[at].split())
        wanted = text[at + 1].split()[1:]
        sprayed = text[at + 2].split()[1:]
        at += 3
        count = 0
        total = 0
        ids = []
        for row in text[at:at + n]:
            cid, fruit, field, kg = row.split()
            good = False
            for w in wanted:
                if w == fruit:
                    good = True
            for s in sprayed:
                if s == field:
                    good = False
            if good and low <= int(kg) and int(kg) < high:
                count += 1
                total += int(kg)
                ids.append(cid)
        at += n
        print(" ".join([str(count), str(total)] + ids))


main()
