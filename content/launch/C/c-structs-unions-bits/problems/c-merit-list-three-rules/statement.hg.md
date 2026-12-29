**`void make_merit_list(Student a[], int n)` likho** jo array ko khud merit order mein laga de:

- zyada marks pehle;
- marks barabar hon to **kam absent din** wala pehle;
- dono barabar hon to chhota roll number pehle.

Type pehle se likha hai:

`typedef struct { int roll; int marks; int absent; } Student;`

Program array bharta hai, tumhara function call karta hai aur naye order mein har student print karta hai. Har student ke roll number, marks aur absent din usi ke saath rehne chahiye.
