import sys


data = sys.stdin.read().split()
city, temp, hum = data[0], data[1], data[2]
board = ["==" + " " + city + " " + "==", " ".join(["Temp:", temp, "C"]), " ".join(["Humidity:", hum + "%"])]
print("\n".join(board))
