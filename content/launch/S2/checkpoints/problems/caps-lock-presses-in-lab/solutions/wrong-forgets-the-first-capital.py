import sys


def caps_presses(word):
    on = 1 if "A" <= word[0] <= "Z" else 0
    presses = 0
    for i in range(len(word)):
        c = word[i]
        need = 1 if "A" <= c <= "Z" else 0  # viz: letter
        if need != on:
            presses += 1
            on = need
    return presses


def main():
    word = sys.stdin.read().split()[0]
    print(caps_presses(word))


main()
