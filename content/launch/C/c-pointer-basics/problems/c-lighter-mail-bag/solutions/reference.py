def main():
    red, blue = map(int, input().split())
    input()
    for w in map(int, input().split()):
        if blue < red:
            blue += w
        else:
            red += w
        print(red, blue)


main()
