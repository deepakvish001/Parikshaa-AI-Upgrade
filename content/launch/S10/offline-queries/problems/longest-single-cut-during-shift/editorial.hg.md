## Samasya

**Har shift ke liye koi ek cut sabse zyada kitne minute share karta hai.**

```text
Input   Output
3 3     4
2 9     0
10 12   7
14 19
5 13
12 14
1 30
```

5..13 me cut 2..9, 9 - 5 = 4 aur 10..12, 2 share karta hai. 12..14 me kuch positive nahi. 1..30 me saare cuts andar hain aur sabse lamba 7 ka hai.

## Samasya samjho

- Sirf ek cut gina jaata hai.
- Sire chhoone se kuch share nahi hota.
- Ek cut poori shift dhak sakta hai.

> **Note:** `min(e, r) - max(s, l)` aasaan ho jaata hai jab pata ho ki `s, l` me aur `e, r` me kaun jeetta hai.

## Hal tak pahuncho

### Example 1: cut ki teen positions

Shift 10..30 aur cuts 4..16, 18..25, 27..40 lo. Pehla 10 se pehle shuru hai, to 16 - 10 = 6. Aakhri 30 ke baad khatam hai, to 30 - 27 = 3. Beech wala andar hai aur 7 deta hai. Jawab 7.

**Kyun ye example?** Har cut alag case me hai, aur andar wala jeetta hai.

### Brute force

Har shift ke liye har cut: 900 million steps.

### Optimal

s <= l wale cuts me common time min(e, r) - l hai, to sirf sabse bada e matter karta hai: starts par prefix maximum. e >= r wale me r - max(s, l), to sirf sabse chhota s: ends par suffix minimum. Baaki har cut andar hai aur uska hissa uski length. Shifts ko l ke bade se chhote sweep karo, s >= l wale cuts max Fenwick tree me unke end par daalo, aur r tak ke ends poochho.

## Code likho

Input padho, `worstCuts` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:longest-single-cut-during-shif-run]]

Time complexity O((n + q) log n) hai aur extra space O(n + q) hai.

Aam galti: ye maanna ki l se pehle sabse baad me shuru hua cut hi sabse door tak jaata hai.

**Overlap ko is hisaab se todo ki kaunse sire andar hain.**
