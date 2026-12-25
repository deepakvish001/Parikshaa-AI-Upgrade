#include <stdio.h>
#include <stdlib.h>
#include <string.h>

int main(void) {
    char city[32]; if (scanf("%31s", city) != 1) return 0;   // the city name is already read
    int temp; if (scanf("%d", &temp) != 1) return 0;   // the temperature is already read
    int hum; if (scanf("%d", &hum) != 1) return 0;   // the humidity is already read

    printf("== %s ==\n", city);
    printf("Temp: %d C\n", temp);
    printf("Humidity: %d%%\n", hum);
    return 0;
}
