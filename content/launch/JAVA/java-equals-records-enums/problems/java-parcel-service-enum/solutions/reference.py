import sys


def main():
    data = sys.stdin.read().split()
    rates = [("POSTCARD", 6, 0), ("LETTER", 12, 3), ("PARCEL", 40, 8)]
    count = [0, 0, 0]
    for i in range(int(data[0])):
        name, grams = data[1 + 2 * i], int(data[2 + 2 * i])
        for k, (word, fixed, per) in enumerate(rates):
            if word == name:
                count[k] += 1
                blocks = grams // 100 + (1 if grams % 100 else 0)
                print(fixed + per * blocks)
                break
        else:
            print("unknown")
    for k, (word, _, _) in enumerate(rates):
        print(word, count[k])


main()
