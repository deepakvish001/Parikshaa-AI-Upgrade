Local array function ke frame ka hissa hai, to ye `main` ke kuch karne se pehle hi stack par lagbhag 4 MB rakh deta hai:

```
int main() {
    int a[1000000];        // 4 MB inside main's frame
    ...
}
```

1 MB stack par ye turant crash hota hai. 8 MB stack par fit hota hai, par usi lambai ka `long long` array (lagbhag 7.6 MB) lagbhag kuch nahi chhodta, aur 10^7 ka `int` array (lagbhag 38 MB) use tod deta hai. Badi memory limit madad nahi karti: wo alag number hai. Array ko stack se hatao, 3 me se 1 tareeke se:

```
const int MAXN = 1000005;
int a[MAXN];                 // C++: global, outside main, starts as all 0

vector<int> b(n);            // C++: the elements are on the heap, size from the input

int[] c = new int[n];        // Java: every array is on the heap
```

- **Global array (C++):** seedha aur tez, 0 se shuru. Size fixed hai, to sabse bada n aur kuch cells extra lo.
- **`vector` (C++):** size input se; frame me sirf lagbhag 24 bytes ka header. Sabse achha default.
- **`new`:** Java me yahi ek tareeka. C++ me seedhe `new int[n]` ko `delete[]` chahiye, to `vector` lo.

Ye phir bhi memory limit me ginte hain; ye sirf stack ko safe rakhte hain. Hal kiya udaharan 3 inhe 10^6 values ke saath use karta hai.
