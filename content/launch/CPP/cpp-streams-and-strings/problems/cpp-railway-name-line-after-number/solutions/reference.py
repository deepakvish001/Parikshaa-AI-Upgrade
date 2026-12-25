def main():
    n = int(input())
    empty = 0
    for _ in range(n):
        seat = int(input())
        name = input()
        if name == "":
            empty += 1
        print(f"{seat} [{name}] {len(name)}")
    print(f"empty {empty}")


main()
