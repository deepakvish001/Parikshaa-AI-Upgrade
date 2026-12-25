import sys


def cut(text):
    return text.replace("+", "+ ").replace("-", "- ").split()


def fits(bag, patient):
    for letter in "AB":
        if letter in bag and letter not in patient:
            return False
    return not (bag[-1] == "+" and patient[-1] == "-")


def main():
    bags, patients = sys.stdin.read().split()
    stock = [(i + 1, g) for i, g in enumerate(cut(bags))]
    served = 0
    for patient in cut(patients):
        for k in range(len(stock)):
            if fits(stock[k][1], patient):
                del stock[k]
                served += 1
                break
    print(served, stock[0][0] if stock else 0)


main()
