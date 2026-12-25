## Samasya

**Offers aise accept karo ki har din chalne wale kaam uski limits me hon aur profit sabse zyada ho.**

```text
Input    Output
3 4      7
1 1 1
1 2 1
1 3 5
1 1 4
3 3 4
2 2 -1
```

Din 2 busy hona zaroori hai. Do chhote kamaane wale offers aur chhota nuksaan, ek lambe offer se behtar hain.

## Samasya samjho

- Offer `l` se `r` tak poore din cover karta hai.
- Har din ka minimum aur maximum dono hain.
- Minimum tak pahunchne ke liye nuksaan bhi lena pad sakta hai.

> **Note:** Jawab negative ho sakta hai, jo impossible se alag hai.

## Hal tak pahuncho

### Example 1: greedy kyun fail hota hai

Din 1-2 ka 7, din 3-4 ka 7 aur din 2-3 ka 10 wala offer lo, har din ek stand. Greedy 10 leta hai aur kuch fit nahi hota. Do 7 wale offers 14 dete hain.

**Kyun ye example?** Isse dikhta hai ki pehla choice palatne layak hona chahiye, jo flow karta hai.

### Brute force

Offers ka har set try karo. 300 offers par 2 ki power 300 sets hain.

### Optimal

n ek jaise units din 1 se pehle se din T ke baad tak jaate hain. Har din unit day edge par wait karta hai, ya offer lekar l se r tak jump karta hai, jiski cost −v aur capacity 1 hai. Kisi din jo units wait nahi kar rahe wahi chal rahe offers hain. To din d par wait karne wale units n − hi aur n − lo ke beech hain. Lower bounds supply aur demand ban jaate hain. Saari edges time me aage jaati hain, to pehle potentials ek pass se milte hain. Phir saste paths tab tak bhejo jab tak har supply use na ho; agar na ho sake to jawab impossible hai.

## Code likho

Input padho, `bestIncome` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:which-engine-firings-to-book-run]]

Time complexity O(F · (T + n) log T), F is about n + the changes of the limits hai aur extra space O(T + n) hai.

Aam galti: Agla path profitable na ho to ruk jaana. Saari supplies bharni hi padti hain, chahe nuksaan ho.

**Timeline ke har point ki limits line ki capacities banti hain, aur intervals jump edges.**
