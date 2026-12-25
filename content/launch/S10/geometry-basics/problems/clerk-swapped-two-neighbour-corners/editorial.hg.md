## Samasya

**Wo padosi adla-badli dhoondho, agar hai, jo likhi corner list ko simple polygon bana de.**

```text
Input   Output
4       1
0 0
4 0
0 4
4 4
```

Sides `(4,0)-(0,4)` aur `(4,4)-(0,0)` kaatti hain, to list galat hai. Entries 1 aur 2 badalne se hi simple polygon ban jaata hai, isliye jawab 1.

## Samasya samjho

- Side kisi gair-padosi side ko chhoo bhi nahi sakti.
- Padosi sides ek doosre ke upar nahi padni chahiye.
- `k = n` aakhri aur pehli entry badalta hai.

> **Note:** Teen corners ek seedhi line par theek hain, bas sides overlap na karein.

## Hal tak pahuncho

### Example 1: ek crossing

Maano 20 ki list me sirf side 7 aur side 12 kharab hain. Theek karne ke liye side 7 ya 12 badalni hi hogi. k par adla-badli sides k−1, k, k+1 badalti hai, to sirf k = 6, 7, 8, 11, 12, 13 try karne layak hain.

**Kyun ye example?** Isse dikhta hai ki 20 adla-badli ghat kar 6 reh jaati hain.

### Brute force

Saari n adla-badli try karo aur har ek ke liye saari side jodiyan check karo. n = 700 par ye lagbhag 170 million jodiyan hain.

### Optimal

Likhi list check karo aur pehli galat milne wali jodi par ruko. Koi na ho to 0. Jis side ko koi adla-badli nahi chhooti wo wahi rehti hai, to theek karne wali adla-badli ko dono kharab sides me se ek badalni hogi. Unke paas ki zyada se zyada chhe positions lo, sabse chhoti se try karo, aur pehli simple polygon wali lautao. Har check wahi hai: dono sides ke orientations, aur sab ek line par ho to box test.

## Code likho

Input padho, `swappedPair` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:clerk-swapped-two-neighbour-co-run]]

Time complexity O(n^2) hai aur extra space O(n) hai.

Aam galti: sirf position s aur t try karna aur padosiyon ko bhoolna.

**Kharabi apna ilaaj khud batati hai: sirf use chhoone wale badlav kaam aa sakte hain.**
