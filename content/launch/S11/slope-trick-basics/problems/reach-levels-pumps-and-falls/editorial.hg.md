## Samasya

**Unchaiyan aise chuno ki khudai, pump aur drop wall ka total kharch sabse kam ho.**

```text
Input   Output
3       8
1 9 2
1 9
9 1
```

Beech wali reach unchi hai. Use 2 tak khodne me 7 lagta hai, phir pehle joint par sirf 1 cm pump karna padta hai, total 8. Bed waise hi rakhne me 15 lagta hai.

## Samasya samjho

- Joint i par ek cm chadhai ka `u_i` aur ek cm girawat ka `d_i` lagta hai.
- Daam 0 ho to wo joint us direction me free hai.
- Unchai koi bhi whole number ho sakti hai.

> **Note:** Girawat mana karne wale niyam ke ulta, yahan har shape allowed hai, bas daam dekar.

## Hal tak pahuncho

### Example 1: saste pump wali ek chadhai

Unchaiyan 0 aur 10 lo, u = 0 aur d = 9. Step upar jaata hai aur uthana free hai, to na khudai na kharch: 0. Agar u 3 hota, to kisi bhi reach ko 1 cm khodne me 1 lagta aur 3 bachta, to reaches mil jaati aur kharch 10 hota.

**Kyun ye example?** Joint ka daam tay karta hai ki kitna unchai ka farak rakhna theek hai.

### Brute force

Har reach aur har unchai ke liye har pichli unchai try karo. Ye n guna V square hai, V 10^6 ke paas ho to namumkin.

### Optimal

F(x) maano sabse sasta kharch jab abhi ki reach ki unchai x hai. Ye convex hai, slopes whole numbers hain, aur har breakpoint slope ek badhata hai. |x - a| jodne se ek point girne wali taraf aur ek chadhne wali taraf aata hai; dono sire cross karein to unhe badal do aur gap ka kharch do. Agli reach par har x ke liye pichle y ka sabse sasta plus u(x - y) ya d(y - x) lete hain. Isse F u se tez nahi chadhta aur d se tez nahi girta. To girne wali taraf sirf d points aur chadhne wali par u points bach sakte hain: sabse bahar wale hatao. Dono sire chahiye, to multiset ya lazy removal wale do heaps lo.

## Code likho

Input padho, `canalCost` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:reach-levels-pumps-and-falls-run]]

Time complexity O(n log n) hai aur extra space O(n) hai.

Aam galti: minimum ke paas wale points hatana, ya ulat dena ki kaunsa daam kaunsi taraf ko limit karta hai.

**Value badalne ka linear daam kharch ke slopes ko clip karta hai.**
