def main():
    top = int(input())
    total = 0
    for x in range(1, top + 1):
        screen = []
        for ch in str(x):
            if screen and screen[-1] == ch:
                screen.pop()
            else:
                screen.append(ch)
        if not screen:
            total += 1
    print(total % 1000000007)


main()
