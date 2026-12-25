## Samasya

**Wo sabse pehla minute batao jab tak dono kind ki saari files time par ho sakein.**

```text
Input   Output
2 1 2   8
2 4
3 20
1 9
```

Dono home files saath rakhne par ek hi change-over lagta hai, to sab minute 8 par khatam.

## Samasya samjho

- File time par hai agar wo minute `d` tak khatam ho.
- Change-over sirf kind badalne par lagta hai, pehli file se pehle kabhi nahi.
- Koi order kaam na kare to jawab `-1` hai.

> **Note:** Kaam ke minute har order me same hain. Farak sirf change-over aur deadlines ka hai.

## Hal tak pahuncho

### Example 1: doosri kind ki urgent file

`s = 1`, home files `(2,2)` aur `(2,9)`, aur ek vehicle file `(1,4)` lo. Pehli home file 2 par khatam. Phir ek change-over ke baad vehicle file 4 par. Phir aakhri home file 7 par. Dono home files pehle karte to vehicle file 6 par khatam hoti, jo late hai. Jawab 7 hai.

**Kyun ye example?** Yahan aana-jaana majboori hai, isliye har kind ko ek saath rakhna kaafi nahi.

### Brute force

Files ke saare orders try karo. 20 files par billion billion se zyada orders hote hain.

### Optimal

Ek kind ki do files lo jahan baad wali deadline pehle hai. Us file ko doosri ke theek baad le jao. Ab wo wahan khatam hoti hai jahan doosri hoti thi, jo dono deadlines se pehle hai, beech ka sab kuch pehle khisakta hai, aur koi change-over nahi badhta. To har kind deadline order me jaati hai. Ab `i` home aur `j` vehicle files aur aakhri kind par table chalao. Chhota finishing time kabhi bura nahi, isliye har state me ek number kaafi hai.

## Code likho

Input padho, `earliestClose` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:two-kinds-of-loan-files-switch-run]]

Time complexity O(n · m) hai aur extra space O(m) rows of the table hai.

Aam galti: dono kind ki saari files ek deadline queue me daalna. Wo order tabhi sahi hai jab change-over free ho.

**Exchange argument group ke andar ka order tay karta hai, aur chhoti table groups ko milati hai.**
