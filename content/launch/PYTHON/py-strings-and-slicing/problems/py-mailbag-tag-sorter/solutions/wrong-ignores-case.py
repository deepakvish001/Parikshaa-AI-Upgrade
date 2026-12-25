def sort_tags(tags, prefixes, suffixes):
    front = tuple(prefixes)
    back = tuple(suffixes)
    result = []
    for tag in tags:
        urgent = tag.lower().startswith(tuple(x.lower() for x in front))
        fragile = tag.lower().endswith(tuple(x.lower() for x in back))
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
