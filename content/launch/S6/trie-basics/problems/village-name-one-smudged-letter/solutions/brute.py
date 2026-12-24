import sys


def main():
    data = sys.stdin.read().split()
    n = int(data[0])
    names = data[2:2 + n]
    for text in data[2 + n:]:
        count = 0
        for name in names:
            if len(name) >= len(text):
                wrong = 0
                for x, y in zip(name, text):
                    if x != y:
                        wrong += 1
                if wrong <= 1:
                    count += 1
        print(count)


main()
