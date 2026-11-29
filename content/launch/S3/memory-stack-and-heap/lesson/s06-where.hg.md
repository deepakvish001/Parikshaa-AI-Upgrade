Local array function ke frame ka hissa hota hai. To ye line `main` ke kuch bhi karne se pehle stack par 4 MB rakh deti hai:

```
int main() {
    int a[1000000];        // 4 MB inside main's frame
    ...
}
```

1 MB stack par ye turant crash hota hai. 8 MB stack par fit ho jaata hai, par thodi hi jagah chhodta hai, aur usi lambai ka `long long` array (8 MB) ya 10^7 ka `int` array (40 MB) use bhi tod deta hai. Memory limit madad nahi karti: wo alag, bahut bada number hai.

Array ko stack se hatao. Tumhare paas 3 achhe tareeke hain:

```
const int MAXN = 1000005;
int a[MAXN];                 // C++: global, outside main, starts as all 0

vector<int> b(n);            // C++: the elements are on the heap, size from the input

int[] c = new int[n];        // Java: every array is on the heap
```

- **Global array (C++).** Seedha aur tez. Iska size fixed hai, to constraints ka sabse bada n aur kuch extra cells lo. Ye 0 se bhara shuru hota hai.
- **`vector` (C++).** Size input se aa sakta hai, to utna hi lete ho jitna chahiye. Frame me sirf chhota header (lagbhag 24 bytes) baithta hai. Zyadatar code ke liye yahi lo.
- **`new` (C++ aur Java).** Java me array banane ka yahi ek tareeka hai. C++ me seedha `new int[n]` bhi chalta hai, par phir `delete[]` khud karna padta hai, to `vector` behtar aadat hai.

Ye 3 tareeke phir bhi memory limit me ginte hain. Ye sirf stack ko overflow hone se rokte hain. Hal kiya udaharan 3 global array aur `vector` (aur Java ka `new`) 10^6 values ke saath dikhata hai.
