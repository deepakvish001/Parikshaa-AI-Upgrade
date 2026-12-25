## Samasya

**`T` tak length wali pehle-upar-phir-neeche walk ka sabse ooncha summit aur uski sabse chhoti walk nikalo.**

```text
Input             Output
4 4 20            300 11
100 300 500 200
1 2 5
2 4 6
1 3 15
3 4 10
```

Walk 1, 2, 4 ka summit 300 aur length 11 hai. Village 3 ooncha hai, par uske upar se sabse chhoti walk 25 metre ki hai, jo 20 se zyada hai.

## Samasya samjho

- Pehle hisse me step tab allowed hai jab height ghate nahi, aur doosre hisse me jab height badhe nahi.
- Kisi village ya path par do baar chalna theek hai, to walk ek side wali choti par chadh kar laut sakti hai.
- Barabar summit height me sirf sabse chhoti length matter karti hai.

> **Note:** Barabar height wale steps dono hisson me allowed hain, isliye flat path summit ke kisi bhi taraf use ho sakta hai.

## Hal tak pahuncho

### Example 1: side me choti

Village 1 aur village 3 ki height 10 lo, village 2 ki 90, aur paths 1-2 aur 2-3 10 metre ke. Summit village 2 hai: walk 10 metre chadhti aur 10 metre utarti hai, to length 20. `T = 19` par village 2 wali walk nahi banti, aur koi doosra summit bhi nahi, to jawab `-1` hai.

**Kyun ye example?** Isse dikhta hai ki summit walk ka mod hai, aur dono hisson ki keemat alag alag lagti hai.

### Brute force

Har village ko summit maan kar wahan se neeche village 1 aur n tak search karo. Ye 30000 paths par 20000 searches hain, hundreds of millions steps.

### Optimal

Walk ko summit `x` par kaato. Pehla hissa village 1 se `x` tak chadhta hai. Doosra hissa ulta padho to village n se `x` tak chadhta hai. To village 1 se ek search aur village n se ek search chalao, dono sirf us village par step lein jo neeche na ho. Phir har `x` ke liye sabse chhoti walk dono distances ka jod hai. Sabse ooncha `x` rakho jiska jod `T` se zyada na ho, aur us height ka sabse chhota jod.

## Code likho

Input padho, `bestView` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:highest-viewpoint-climb-then-o-run]]

Time complexity O((n + m) log m) hai aur extra space O(n + m) hai.

Aam galti: height ke niyam ke bina normal shortest distances lena. Tab walk kai baar upar neeche hoti hai.

**Jis walk ko ek hi baar mudna hai, wo do one-way searches hain jo mod par milti hain.**
