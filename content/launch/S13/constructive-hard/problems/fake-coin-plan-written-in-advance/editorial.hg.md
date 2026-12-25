## Samasya

**Weighings ka sabse chhota tay plan print karo jo hamesha ek nakli sikka dhoondh le.**

```text
Input   Output
5 0     3
        1
        1
        4
        1
        1
        3
        2
        3 4
        1 2
```

Plan ke har sikke ke apne do results hain, ek bhaari ke liye aur ek halke ke liye. Sikka 5 ka result "sab barabar" hai. Do weighings zyada se zyada 4 sikke sambhalti hain.

## Samasya samjho

- Plan tay hai, isliye har weighing me sikke ki jagah tay hai.
- Dono pans par barabar ginti ke sikke chahiye.
- Sikka `0` tabhi hai jab `g = 1`.

> **Note:** Nakli sikke ka prakaar unknown reh sakta hai. Isse ek sikka aisa ho sakta hai jo kabhi na tole.

## Hal tak pahuncho

### Example 1: n = 4 aur do weighings

Row `0 1` lo. Har number me 1 jodo aur 2 ko -1 bana do: `1 -1`. Ek baar aur: `-1 0`. Har column me ek 1, ek -1 aur ek 0 hai. Isliye 2 ko 3 ke saamne tolo, phir 1 ko 2 ke saamne. Sikka 4 bahar rehta hai.

**Kyun ye example?** Teen ka ek group aur zero row milkar do weighings ka sabse bada size dete hain.

### Brute force

Rows ke saare choices try karo. Kuch sau sikke bahut zyada hain.

### Optimal

Ek sikka apni row aur ulti row dono le leta hai, aur sirf zero row khud apni ulti hai. Isliye `2n - 1` zyada se zyada `3^w` hai. Sikka 0 ke bina `n = (3^w + 1) / 2` har row use karega. Tab har column me `3^(w-1)` non-zero numbers hain, jo odd hai, aur balance nahi ho sakta. Isliye `n` zyada se zyada `(3^w - 1) / 2` hai. Plan teen-teen ke groups se banao. `n = 3q + 1` ke liye zero row jodo. Sikka 0 ke saath `n = 3q + 2` ke liye ones ki row bhi jodo, jiske saamne sikka 0 rahe. Sikka 0 ke bina do groups me se 4 rows lo jo balance hon: `1 1 -1`, `0 0 -1`, `0 -1 1`, `-1 0 1`, bade `w` ke liye aakhri number dohrao. Un do groups ko dobara use mat karo.

## Code likho

Input padho, `planWeighings` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:fake-coin-plan-written-in-adva-run]]

Time complexity O(n log n) hai aur extra space O(n log n) hai.

Aam galti: mashhoor bound `(3^w - 3) / 2` use karna, jo sikke ka prakaar bhi maangta hai.

**Tay plan ko code words bana do, phir limits sirf ginti aur balance hain.**
