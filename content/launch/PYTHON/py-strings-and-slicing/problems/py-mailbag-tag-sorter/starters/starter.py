def sort_tags(tags, prefixes, suffixes):
    # TODO: your code here
    return []


def main():
    n, p, s = map(int, input().split())
    prefixes = [input() for _ in range(p)]
    suffixes = [input() for _ in range(s)]
    tags = [input() for _ in range(n)]
    for word in sort_tags(tags, prefixes, suffixes):
        print(word)


main()
