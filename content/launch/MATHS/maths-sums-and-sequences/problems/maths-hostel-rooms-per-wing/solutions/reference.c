#include <stdio.h>
#include <stdlib.h>
#include <string.h>

/* a has the students of the n wings. Returns the rooms and writes the empty beds. */
long long rooms_needed(int n, long long k, const long long* a, long long* empty_beds) {
    long long rooms = 0;
    long long students = 0;
    for (int i = 0; i < n; i++) {
        rooms += (a[i] + k - 1) / k;
        students += a[i];
    }
    *empty_beds = rooms * k - students;
    return rooms;
}

int main(void) {
    int n;
    long long k;
    if (scanf("%d %lld", &n, &k) != 2) return 0;
    long long* a = (long long*)malloc(n * sizeof(long long));
    for (int i = 0; i < n; i++) scanf("%lld", &a[i]);
    long long empty_beds;
    long long rooms = rooms_needed(n, k, a, &empty_beds);
    printf("%lld %lld\n", rooms, empty_beds);
    free(a);
    return 0;
}
