#include <stdio.h>

typedef struct {
    int day;
    int month;
    int year;
} Date;

typedef struct {
    int roll;
    Date birth;
    Date joined;
} Student;

int age_at_joining(Student s) {
    int age = s.joined.year - s.birth.year;
    if (s.joined.month < s.birth.month || (s.joined.month == s.birth.month && s.joined.day < s.birth.day)) age--;
    return age;
}

int born_after(Date a, Date b) {
    if (a.year != b.year) return a.year > b.year;
    if (a.month != b.month) return a.month > b.month;
    return a.day > b.day;
}

int main(void) {
    int n;
    if (scanf("%d", &n) != 1) return 0;
    Student young;
    for (int i = 0; i < n; i++) {
        Student s;
        if (scanf("%d %d %d %d %d %d %d", &s.roll, &s.birth.day, &s.birth.month, &s.birth.year,
                  &s.joined.day, &s.joined.month, &s.joined.year) != 7) return 0;
        printf("%d %d\n", s.roll, age_at_joining(s));
        if (i == 0 || born_after(s.birth, young.birth)) young = s;
    }
    printf("%d\n", young.roll);
    return 0;
}
