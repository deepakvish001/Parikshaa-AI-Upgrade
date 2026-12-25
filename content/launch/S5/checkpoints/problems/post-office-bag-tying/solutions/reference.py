import sys


def tie_bags(grades):
    # Return the grades of the pile, bottom to top.
    pile = []
    for grade in grades:
        while pile and pile[-1] == grade:
            pile.pop()
            grade += 1
        pile.append(grade)  # viz: put
    return pile


def main():
    data = sys.stdin.read().split()
    pile = tie_bags([int(x) for x in data[1:]])
    print(len(pile))
    print(*pile)


main()
