## Samasya

**Camps ke wo ordered pairs gino jinke beech strictly mushkil hote jaate trails wala trek ho.**

```text
Input   Output
4 4     11
1 2 1
2 3 2
3 4 3
1 4 4
```

Pehle sample me pagdandiyan difficulty 1 se 4 ki ek ring hain. Camp 1, 2 aur 3 sab tak pahunchte hain, par camp 4, camp 2 tak nahi.

## Samasya samjho

- Pagdandiyon ka kram matter karta hai, to `u` se `v` aur `v` se `u` alag pairs hain.
- Barabar difficulty wali pagdandiyan ek ke baad ek nahi aa sakti.
- Camps dobara aa sakte hain.

> **Note:** Trek uski pagdandiyon se tay hota hai, aur unki difficulty sirf badh sakti hai.

## Hal tak pahuncho

### Example 1: chaar camps ki ek line

Line `1-2-3-4` lo, difficulty 7, 3, 9. Pehle 9 lo: camp 3 aur 4 ek doosre ko jaan lete hain. Phir 7: camp 1, 2 ko aur camp 2, 1 ko jaanta hai, aur camp 2 ke paas abhi 7 se mushkil kuch nahi. Phir 3: camp 2 ko 3 aur 4 milte hain, aur camp 3 ko 2 aur 1.

**Kyun ye example?** Isse dikhta hai ki set me sirf wahi ho jo zyada mushkil pagdandiyon se mil sakta hai.

### Brute force

Har camp se camp aur aakhri difficulty ke jodon par search karo. 20000 camps ke liye ye bahut saara kaam dobara karta hai.

### Optimal

Difficulty `w` wali pagdandi se shuru hua trek sirf usse mushkil pagdandiyon par aage badhta hai. Isliye difficulties upar se neeche lo. Pagdandi `a-b` ke liye camp `a` ko `b` aur `b` ka wo set milta hai jo is difficulty se pehle tha, aur `b` ke liye bhi yahi. Ek difficulty ke saare camps ke sets badalne se pehle copy karo. Har set ko bits me rakho, to ek union lagbhag 320 word operations ka hai. Aakhir me sets ke size jodo, camp khud ko chhodkar.

## Code likho

Input padho, `countTreks` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:scout-treks-harder-every-trail-run]]

Time complexity O(m log m + m · n / 64) hai aur extra space O(n² / 64) hai.

Aam galti: sets ko pagdandi-pagdandi update karna, jisse barabar difficulty ki do pagdandiyan lagatar chal jaati hain.

**Jab niyam edges ka kram tay kare, to unhe usi kram me lo aur poore sets dobara use karo.**
