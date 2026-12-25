## Samasya

**Batao ki poora code poore parchi pattern me fit hota hai ya nahi.**

```text
Input   Output
kaaj    YES
ka*.
```

Code `kaaj` me `k`, phir `a*` do letters ke saath, phir `.` `j` ke saath match hota hai, to jawab `YES` hai.

## Samasya samjho

- Match me code ka har letter aur pattern ka har sign use hona chahiye.
- `*` sirf apne pehle wale sign ke saath kaam karta hai.
- Star wala sign zero letters bhi le sakta hai.

> **Note:** Pehle se kisi ko nahi pata ki star kitne letters le. Isi choice ko table sambhalti hai.

## Hal tak pahuncho

### Example 1: ek star jise laalchi nahi hona chahiye

Code `ttt` aur pattern `t*t` lo. `t*` teeno letters le sakta hai, par phir aakhri `t` ke liye kuch nahi bachta. Agar wo do le, to aakhri `t` teesra le leta hai. To jawab yes hai.

**Kyun ye example?** Jitna ho sake utna lena yahan fail hota hai, isliye greedy niyam se choice nahi ho sakti.

### Brute force

Har star ke liye letters ki har ginti try karo aur fail hone par wapas aao. Sau stars ke saath ye wahi jagah anginat baar dohrata hai.

### Optimal

Row `i` har `j` ke liye batati hai ki pehle `i` letters pehle `j` signs me fit hain ya nahi. Saade letter ya dot ko match aur pichli row ka `j - 1` chahiye. Star wali unit ko ya to chhoda jaata hai (`cur[j - 2]`), ya wo ye letter lekar wahin rehti hai (`prev[j]`). Row 0 sirf star wali units wale prefixes ke liye true hai.

## Code likho

Input padho, `fitsSlip` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:classic-post-office-address-pa-run]]

Time complexity O(n · m) hai aur extra space O(m) hai.

Aam galti: bhool jaana ki star zero letters le sakta hai, khaaskar pehli row me.

**Repeat sign wala pattern do prefixes ki table hai.**
