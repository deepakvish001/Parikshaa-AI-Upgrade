import sys


def main():
    for s in sys.stdin.read().split()[1:]:
        parts = s.split("@")
        if len(parts) != 2 or not parts[0] or "." not in parts[1]:
            print("NO")
            continue
        domain, _, ending = parts[1].rpartition(".")
        if domain and ending:
            print(parts[0], domain, ending)
        else:
            print("NO")


main()
