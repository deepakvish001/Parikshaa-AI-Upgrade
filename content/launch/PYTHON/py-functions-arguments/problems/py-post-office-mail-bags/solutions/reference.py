import sys

def add_letter(letter, bag=None):
    if bag is None:
        bag = []
    bag.append(letter)
    return bag


def show(bag):
    return " ".join(map(str, bag)) or "-"


def main():
    t = sys.stdin.read().split()
    bags = []
    i = 1
    for _ in range(int(t[0])):
        word = t[i]
        i += 1
        if word == "empty":
            bags.append([])
        elif word == "new":
            got = add_letter(int(t[i]))
            i += 1
            bags.append(got)
            print(show(got))
        else:
            target = bags[int(t[i]) - 1]
            got = add_letter(int(t[i + 1]), target)
            i += 2
            print(show(got) if got is target else "copy")
    for bag in bags:
        print(show(bag))


main()
