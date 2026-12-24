Office ka app har employee ka pehla punch-in minute likhta hai. Har subah sheet saaf ho jaati hai. Office me das lakh tak employee ids hain, aur test ke din bahut chhote aur bahut saare ho sakte hain.

**Class `AttendanceSheet` banao.**

- `punch(id, minute)` punch likhta hai. Din ka sirf **pehla** punch ginta hai. Ye aaj `id` ke liye likha hua minute lautata hai.
- `when(id)` aaj ka likha minute lautata hai, ya `-1` agar `id` ne aaj punch nahi kiya.
- `present()` batata hai aaj kitne employees ne punch kiya.
- `newDay()` poori sheet saaf karta hai. Kuch nahi lautata.

Python aur C me aakhri wala `new_day` hai. Constructor kuch nahi leta. Program `punch`, `when` aur `present` ke jawab print karta hai.
