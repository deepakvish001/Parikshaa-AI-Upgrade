def main():
    seen = {}
    for _ in range(int(input())):
        p = input().split()
        if p[0] == "P":
            text = "ticket " + str(int(p[1]))
        elif p[0] == "T":
            text = "token " + str(int(p[1]))
        else:
            text = "berth %s-%d" % (p[1], int(p[2]))
        print(text, seen.get(text, 0))
        seen[text] = seen.get(text, 0) + 1


main()
