## Samasya

**Jab har pair ka kharcha formula se ho, tab sabse sasta connected network banao.**

```text
Input       Output
5           40
1 8 3 6 2
7 2 4 9 5
```

Paanch stations ke das pairs hain. Sabse saste se lete hue do groups jodne wale pairs ke kharche 8, 9, 11 aur 12 hain, to total 40 hai.

## Samasya samjho

- Har station pair ek possible ropeway hai, karib 8 * 10^8.
- Pair ka kharcha dono direction ki zaroorat me se bada hai.
- Total 32 bits se bada hota hai.

> **Note:** Sirf total poocha hai, ropeways nahi.

## Hal tak pahuncho

### Example 1: ulti taraf wale do stations

Loads a = 2, 9 aur b = 8, 1 lo. Farak a - b -6 aur 8 hai. Pehle se jaane me 2 + 1 = 3 chahiye, doosre se 9 + 8 = 17. Kharcha 17 hai, yaani bade farak wale station ke start load wala sum.

**Kyun ye example?** Isse dikhta hai ki a - b ka order tay karta hai kaunsa sum ginna hai.

### Brute force

Har pair likh kar Kruskal chalao. 40000 stations ke liye pairs bahut zyada hain.

### Optimal

Boruvka ke ek round me har group doosre group ka apna sabse sasta ropeway jodta hai, aur groups kam se kam aadhe ho jaate hain. Station `i` ke liye jis partner `j` ka `a[j] - b[j]` uske barabar ya chhota hai, uska kharcha `a[i] + b[j]` hai; baaki ka `a[j] + b[i]`. To `a - b` se ek baar sort karo. Left se sweep karte hue alag groups ke do sabse chhote `b` rakho, aur right se do sabse chhote `a`. Do me se ek hamesha doosre group ka hota hai. Phir groups jodo aur dobara karo.

## Code likho

Input padho, `ropewayCost` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:two-way-ropeway-stronger-motor-run]]

Time complexity O(n log n) hai aur extra space O(n) hai.

Aam galti: sirf ek minimum rakhna, jo aksar apne hi group ka hota hai aur kuch nahi milta.

**Jab max sorting se do cases me bat jaaye, to prefix minima poore graph ki jagah le lete hain.**
