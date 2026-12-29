import json


def cut_jobs(jobs, size, overlap):
    # TODO: cut every job into parts that overlap
    return []


def main():
    for _ in range(int(input())):
        case = json.loads(input())
        print(json.dumps(cut_jobs(case["jobs"], case["size"], case["overlap"]), sort_keys=True))


main()
