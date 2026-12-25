def main():
    n, p, s = map(int, input().split())
    front = [input() for _ in range(p)]
    back = [input() for _ in range(s)]
    for _ in range(n):
        tag = input()
        urgent = False
        for x in front:
            if tag[:len(x)] == x:
                urgent = True
        fragile = False
        for x in back:
            if len(x) <= len(tag) and tag[len(tag) - len(x):] == x:
                fragile = True
        if urgent and fragile:
            print("BOTH")
        elif urgent:
            print("URGENT")
        elif fragile:
            print("FRAGILE")
        else:
            print("PLAIN")


main()
