import sys


def main():
    data = sys.stdin.read().split()
    k = int(data[1])
    s = data[2]
    made = {""}
    for ch in s:
        new = set()
        for word in made:
            longer = word + ch
            if not longer.endswith(ch * (k + 1)):
                new.add(longer)
        made |= new
    print((len(made) - 1) % 1000000007)


main()
