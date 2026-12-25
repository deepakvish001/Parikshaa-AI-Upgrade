def main():
    line = input().strip()
    a, b = line.count("N"), line.count("T")
    if a == b:
        a += line[0] == "N"
    print("Neem" if a > b else "Teak")


main()
