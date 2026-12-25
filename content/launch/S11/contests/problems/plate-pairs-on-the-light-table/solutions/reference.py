import sys


def plate_game(s):
    # Return (winner, number of plates left).
    stack = []
    moves = 0
    for letter in s:
        if stack and stack[-1] == letter:
            stack.pop()  # viz: pop
            moves += 1
        else:
            stack.append(letter)  # viz: push
    return ("Tara" if moves % 2 else "Kabir"), len(stack)


def main():
    s = sys.stdin.readline().strip()
    print(*plate_game(s))


main()
