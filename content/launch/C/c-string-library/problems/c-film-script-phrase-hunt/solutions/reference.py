def main():
    script = input()
    for _ in range(int(input())):
        p = input()
        where = [i + 1 for i in range(len(script)) if script[i:i + len(p)] == p]
        if where:
            print(len(where), where[0], where[-1])
        else:
            print("0 0 0")


main()
