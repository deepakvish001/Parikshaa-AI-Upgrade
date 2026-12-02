Player dry-run program chalata hai. Ye n = 7 ke liye zig-zag banata hai aur phir use waise check karta hai jaise ek checker karta.

| step | kya hota hai | array |
|---|---|---|
| start | 1..7 order me | 1 2 3 4 5 6 7 |
| 2 aur 3 swap | position 2 peak banti hai | 1 3 2 4 5 6 7 |
| 4 aur 5 swap | position 4 peak banti hai | 1 3 2 5 4 6 7 |
| 6 aur 7 swap | position 6 peak banti hai | 1 3 2 5 4 7 6 |
| ginti check | 7 numbers | |
| values check | 1..7 me se har ek ek hi baar | |
| signs check | < > < > < > | |
| natija | valid | |

3 cheezein dekho:

- **Har swap 1 peak banata hai aur kuch nahi todta.** Positions i aur i + 1 ke swap se pehle, i se aage ke numbers abhi bhi sorted hain. Uske baad, i wala number dono padosiyon se bada hai, aur i + 1 wala number agle se chhota hai. To i + 1 tak ke signs sahi hain, aur baaki agle swap ke liye abhi bhi ek saaf badhta hua run hai. Yahi poora proof hai.
- **Aakhri number.** n = 7 odd hai, to aakhri swap positions 6 aur 7 use karta hai, aur signs > par khatam hote hain. n = 8 ke liye 8 apni jagah rehta hai aur signs < par khatam hote hain, jaise udaharan 3 me.
- **Check build par bharosa nahi karta.** Wo ginta hai, values ko `seen` me mark karta hai, aur sirf tab signs padhta hai. Loop me bug, jaise `i += 2` ki jagah `i += 1`, signs wali line me dikh jaata.

Player me cells array hain, aur chamakti cell wo position hai jis par step kaam karta hai. Play dabaane se pehle bolo ki har swap ke baad array kya hai.
