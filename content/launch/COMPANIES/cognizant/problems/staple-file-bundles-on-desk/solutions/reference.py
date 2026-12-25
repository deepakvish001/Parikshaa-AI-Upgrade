import sys


def final_pile(c, p):
    # Return the bundle sizes from bottom to top after all files have arrived.
    pile = []
    for pages in p:
        top = pages
        while pile and pile[-1] <= top and pile[-1] + top <= c:
            top += pile.pop()  # viz: staple
        pile.append(top)  # viz: put
    return pile


def main():
    data = list(map(int, sys.stdin.read().split()))
    n, c = data[0], data[1]
    pile = final_pile(c, data[2:2 + n])
    print(len(pile))
    print(*pile)


main()
