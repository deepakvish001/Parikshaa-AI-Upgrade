- Dono bhashaon me **ek jaisi shakal**: `for` ke andar `for`, aur `break` sirf andar wale se nikalta hai.
- **Dono loops me ek hi naam.** C++ me ye compile hota hai, aur andar wala `i` bahar wale ko chhupa deta hai:

```cpp
for (int i = 1; i <= 2; i++) {
    for (int i = 1; i <= 3; i++) {   // a new i that hides the outer i
        cout << i;
    }
}
// prints: 123123
```

Yahan ye theek lagta hai, par andar wale loop me aap bahar wale `i` tak nahi pahunch sakte, isliye row number ka har use chupchaap galat hota hai. Hamesha alag naam use karo, jaise `i` aur `j`.

- **Java me yahi code compile nahi hota.** Java andar ke variable ko bahar ke zinda variable ka naam nahi lene deta: error kehta hai ki `i` pehle se defined hai. Ye acchi baat hai: compiler aapke liye galti pakad leta hai.
- **Dono loops se nikalna.** Dono bhashaein flag use kar sakti hain, jaise Udaharan 5 me. Java me labeled break (`break outer;`) bhi hai, pichhle chapter se; C++ me nahi. Flag har jagah chalta hai aur padhne me aasan hai.
- **Badi ginti:** C++ `long long` use karta hai, Java `long`.
