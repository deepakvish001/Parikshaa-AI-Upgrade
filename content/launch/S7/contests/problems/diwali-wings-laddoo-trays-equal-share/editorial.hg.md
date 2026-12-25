## Samasya

**Har wing se ek tray chuno taaki total k se poora bhaag ho aur sabse chhota ho.**

```text
Input   Output
3 7     14
3 4
6 9
2 8
```

Saari chhoti trays se 11 milta hai, jo 7 se poora bhaag nahi hota. Sirf doosri wing ko badi tray dene par 3 + 9 + 2 = 14 milta hai, kaam karne wala sabse chhota total.

## Samasya samjho

- Har wing theek ek tray laati hai, na zero na do.
- Sirf wahi totals chalte hain jo `k` se poore bhaag hon.
- Koi chunav kaam na kare to jawab `-1` hai, aur totals 32 bits se bade ho sakte hain.

> **Note:** Saari chhoti trays ke remainder ko ek wing badal kar theek karna kaafi nahi.

## Hal tak pahuncho

### Example 1: do wings jo dono badalti hain

k ko 3 lo aur do wings, har ek 1 ya 2 deti hai. Totals 2, 3 aur 4 hain. Sirf 3, 3 se bhaag hota hai, to theek ek wing badi tray leti hai. k 4 ho to sirf 4 chalta hai, to dono wings badalti hain.

**Kyun ye example?** Isse dikhta hai ki kitni wings badalni hain ye remainders par tika hai, kisi tay niyam par nahi.

### Brute force

Har wing ke liye dono trays try karo aur har total check karo. 1000 wings par 2^1000 chunav hain.

### Optimal

Total `k` se bhaag hoga ya nahi, ye sirf uske remainder par tika hai. Pehli kuch wings ke jin chunavon ka remainder ek hai, unme sabse chhota total rakhna hi sahi hai, kyunki baad ki wings sab me ek jaisa jodti hain. To har remainder ke liye ek number rakho. Nayi wing ke liye khali row lo, aur har pahunche remainder me chhoti tray bhi jodo aur badi bhi. Aakhri wing ke baad remainder 0 wali value jawab hai.

## Code likho

Input padho, `fewestLaddoos` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:diwali-wings-laddoo-trays-equa-run]]

Time complexity O(n · k) hai aur extra space O(k) hai.

Aam galti: purani row ko usi jagah update karna, jisse ek wing do trays le aati hai.

**Jab sirf divisibility matter karti hai, to remainder hi poori state hai.**
