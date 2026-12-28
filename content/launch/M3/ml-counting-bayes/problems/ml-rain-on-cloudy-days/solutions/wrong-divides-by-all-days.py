import sys
import numpy as np


def rain_and_cloud(cloud, rain):
    both = int(np.sum((cloud == 1) & (rain == 1)))
    cloudy = int(np.sum(cloud))
    rainy = int(np.sum(rain))
    rain_given_cloud = both / len(cloud) if cloudy else -1.0
    cloud_given_rain = both / len(rain) if rainy else -1.0
    return rain_given_cloud, cloud_given_rain


def main():
    data = sys.stdin.read().split()
    at = 1
    for _ in range(int(data[0])):
        n = int(data[at])
        cloud = np.array(data[at + 1:at + 1 + n], dtype=np.int64)
        rain = np.array(data[at + 1 + n:at + 1 + 2 * n], dtype=np.int64)
        at += 1 + 2 * n
        first, second = rain_and_cloud(cloud, rain)
        print("%.6f %.6f" % (first, second))


main()
