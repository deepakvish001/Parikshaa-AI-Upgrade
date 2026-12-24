## Samasya

**Sabse saste coats dhoondho jisse har ghade ko uska chaha rang mile.**

```text
Input       Output
aba         7
5 2 9 9 9
```

`aba` me daam 5 aur 2 ke saath ek `a` coat teeno ghadon ko dhakta hai aur ek `b` coat beech ko theek karta hai, total 7. Har block ko alag rangne par 5 + 2 + 5 = 12 lagte.

## Samasya samjho

- Coat ek rang se paas paas ke ghadon ka ek hissa dhakta hai.
- Baad wala coat pehle wale rang ko poori tarah chhupa deta hai.
- Har ghada apne chahe rang par khatam hona chahiye.

> **Note:** Coat ka daam lambai se nahi badhta, isliye chaude coats faydemand hain.

## Hal tak pahuncho

### Example 1: ek coat do door ghadon ke liye

`cabac` lo, `c` ka daam 4, `a` ka 3, `b` ka 2. Sab par `c`, phir ghade 2 se 4 par `a`, phir ghade 3 par `b`: 4 + 3 + 2 = 9. Paanch blocks ek ek karke rangne par 4 + 3 + 2 + 3 + 4 = 16.

**Kyun ye example?** Isse dikhta hai ki coats ek doosre ke andar basne chahiye.

### Brute force

Har rangai ko state maan kar sabse sasta raasta khojo. States 6 ki power n ki tarah badhte hain.

### Optimal

`i` se shuru hisse ke aakhri ghade `j` ko dekho. Use apna coat mil sakta hai, to daam `dp(i, j-1)` plus uske rang ka daam. Ya pehle ke same rang wale ghade `k` ko rangne wala coat bina extra kharch `j` tak kheench lo. Tab daam `dp(i, k)` plus beech ke ghadon ka daam hai, jo upar se range jaate hain. Sabse chhota lo aur chhote hisse pehle bharo.

## Code likho

Input padho, `glazeCost` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:glaze-shelf-cheapest-coats-run]]

Time complexity O(n^3) hai aur extra space O(n^2) hai.

Aam galti: ek rang ke blocks ginna, jo bhool jaata hai ki ek coat kai coats ke neeche reh sakta hai.

**Tay karo ki range ka aakhri item kaise dhakega.**
