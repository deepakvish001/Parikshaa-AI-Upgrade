import hashlib
import json


def read_stick(runs, bundles):
    # TODO: judge every bundle, then choose the way
    return {"bad": {}, "install": [], "version": runs}


def main():
    for _ in range(int(input())):
        case = json.loads(input())
        print(json.dumps(read_stick(case["runs"], case["bundles"]), sort_keys=True))


main()
