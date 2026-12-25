import numpy as np


def duty_chart(students, nights, shift):
    # TODO: your code here
    return None


def main():
    for _ in range(int(input())):
        students, nights, shift = map(int, input().split())
        chart = duty_chart(students, nights, shift)
        if not isinstance(chart, np.ndarray) or chart.dtype != np.int64 or chart.shape != (students, nights):
            print("not an int64 array of the asked shape")
            continue
        for row in chart.tolist():
            print(*row)
        print(int((chart.sum(axis=0) == 0).sum()))


main()
