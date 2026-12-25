import sys


data = sys.stdin.read().split()
city = data[0]   # the city name is already read
temp = int(data[1])   # the temperature is already read
hum = int(data[2])   # the humidity is already read  # viz: read

print("== " + city + " ==")  # viz: name
print("Temp:", temp, "C")  # viz: temp
print("Humidity: " + str(hum) + "%")  # viz: hum
