def sort_tags(tags, prefixes, suffixes):
    front = tuple(prefixes)
    back = tuple(suffixes)
    result = []
    for tag in tags:
        urgent = any(x in tag for x in front)
        fragile = any(x in tag for x in back)
        if urgent and fragile:
            result.append("BOTH")
        elif urgent:
            result.append("URGENT")
        elif fragile:
            result.append("FRAGILE")
        else:
            result.append("PLAIN")
    return result


def main():
    n, p, s = map(int, input().split())
    prefixes = [input() for _ in range(p)]
    suffixes = [input() for _ in range(s)]
    tags = [input() for _ in range(n)]
    for word in sort_tags(tags, prefixes, suffixes):
        print(word)


main()
