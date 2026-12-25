## Samasya

**Un logon ko gino jo apne column aur bagal ke do columns me aage baithe har insaan se lambe hain.**

```text
Input   Output
3 3     6
4 0 2
3 5 4
6 5 7
```

Aage wali row ke dono logon ko dikhta hai. Row 2 me 5 aur 4 height wale aage ki chairs se lambe hain. Row 3 me aage sabse bada 5 hai, to 6 aur 7 gine jaate hain, kul 6 log.

## Samasya samjho

- `0` khali chair hai, use kabhi nahi ginte.
- Sirf chhote number wali rows rok sakti hain.
- Barabar height bhi rokti hai.

> **Note:** Teen columns har aage wali row ke liye maayne rakhte hain, sirf sabse paas wali ke liye nahi.

## Hal tak pahuncho

### Example 1: do row aage ek lamba insaan

Rows `9 1`, phir `1 1`, phir `10 8` lo. Row 1 se 2 log. Row 2 me dono ruke hain. Row 3 me 10, 9 se lamba hai to use dikhta hai, aur 8 ko 9 rokta hai. Kul 3.

**Kyun ye example?** Rokne wala door aage hai aur bagal ke column me hai.

### Brute force

Har insaan ke liye aage ki saari rows dobara dekho. Ek column me 100000 rows ho to ye karib 5 billion baar dekhna hai.

### Optimal

Aage ki rows ko har column ke ek number me samet sakte hain, wahan ki sabse badi height. Ek row ke har insaan ko columns `c - 1`, `c` aur `c + 1` ki values se compare karo. Poori row check hone ke baad column values ko is row se badhao.

## Code likho

Input padho, `clearViews` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:open-air-show-clear-view-seats-run]]

Time complexity O(n · m) hai aur extra space O(m) hai.

Aam galti: poori row check hone se pehle column value badalna. Tab ek hi row ke padosi ek doosre ko rokte hain.

**Pichhli rows se sirf wahi rakho jo agli rows ko chahiye.**
