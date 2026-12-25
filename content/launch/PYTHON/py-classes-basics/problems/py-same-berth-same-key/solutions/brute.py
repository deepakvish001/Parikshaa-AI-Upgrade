def main():
    held = []
    asked = []
    for _ in range(int(input())):
        p = input().split()
        op = p[0]
        if op == "count":
            print(len(held), len(asked))
            continue
        key = [int(p[1]), p[2].upper(), int(p[3])]
        if op == "raw":
            print("no")
            continue
        if op == "show":
            print(f"{key[0]}/{key[1]}/{key[2]}")
            continue
        if key not in asked:
            asked.append(key)
        found = None
        for row in held:
            if row[0] == key:
                found = row
        if op == "who":
            print(found[1] if found else "free")
        elif op == "book":
            if found:
                print("taken by", found[1])
            else:
                held.append([key, p[4]])
                print("ok")
        else:
            if found:
                held.remove(found)
                print("ok")
            else:
                print("free")


main()
