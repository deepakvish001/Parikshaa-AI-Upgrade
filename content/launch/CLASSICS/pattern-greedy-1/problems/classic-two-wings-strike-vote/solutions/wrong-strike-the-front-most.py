def main():
    line = list(input().strip())
    alive = list(line)
    i = 0
    left = {"N": line.count("N"), "T": line.count("T")}
    ptr = {"N": 0, "T": 0}
    while left["N"] and left["T"]:
        me = alive[i]
        if me:
            other = "T" if me == "N" else "N"
            j = ptr[other]
            while alive[j] != other:
                j += 1
            ptr[other] = j
            alive[j] = ""
            left[other] -= 1
        i = (i + 1) % len(alive)
    print("Neem" if left["N"] else "Teak")


main()
