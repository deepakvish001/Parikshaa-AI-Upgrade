import json


def tidy_headers(pairs):
    # TODO: one entry for each header, whatever its case
    return dict(pairs)


def main():
    for _ in range(int(input())):
        print(json.dumps(tidy_headers(json.loads(input())["headers"]), sort_keys=True))


main()
