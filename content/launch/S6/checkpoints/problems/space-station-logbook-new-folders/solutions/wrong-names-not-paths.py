import sys


def new_folders(paths):
    # paths is a list of strings. Return one count for each path.
    made = set()
    counts = [0] * len(paths)
    for k, path in enumerate(paths):
        for i in range(len(path) + 1):
            if i == len(path) or path[i] == "/":
                folder = path[:i].split("/")[-1]
                if folder not in made:
                    made.add(folder)
                    counts[k] += 1  # viz: create
    return counts


def main():
    data = sys.stdin.read().split()
    print(*new_folders(data[1:]))


main()
