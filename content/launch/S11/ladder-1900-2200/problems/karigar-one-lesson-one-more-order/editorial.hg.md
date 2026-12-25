## Samasya

**Wo na-maujood karigar aur order jodiyan gino jo khatam hone wale orders badha dein.**

```text
Input   Output
4 4 5   2
1 1
2 1
3 2
3 3
4 3
```

Sabse accha plan teen orders karta hai. Karigar 1 ya 2 bachta hai, aur dono me se koi bhi khaali ho sakta hai. Sirf order 4 khula reh sakta hai. Isliye useful lessons 2 guna 1, yaani 2 hain.

## Samasya samjho

- Aaj ka sabse accha plan maximum matching hai.
- Lesson ek nayi edge jodta hai.
- Ek nayi edge matching ko zyada se zyada 1 badhati hai.

> **Note:** Kai alag best plans ho sakte hain. Khaali karigar fixed nahi hai, aur yahi trap hai.

## Hal tak pahuncho

### Example 1: kaam peeche khiskana

Karigar 1 ke paas order 1, karigar 2 ke paas orders 1 aur 2, aur teesra karigar bina skill ke, saath me order 3 bina karigar ke lo. Plan 1 ko 1 aur 2 ko 2 deta hai. Karigar 3 khaali hai, aur koi chain karigar 1 ya 2 ko khaali nahi karti. Order 3 khula hai, aur koi chain order 1 ya 2 ko nahi chhodti. Isliye ek hi lesson chalta hai: karigar 3 order 3 seekhe.

**Kyun ye example?** Isse dikhta hai ki har busy karigar khaali nahi ho sakta.

### Brute force

Har na-maujood jodi try karo aur matching dobara nikalo. Chaalis lakh jodiyon ke saath ye bahut slow hai.

### Optimal

Ek maximum matching nikalo. Karigar `a` aur order `b` ke beech nayi edge tabhi madad karti hai jab us par se augmenting path bane: khaali karigar se `a` tak chain, nayi edge, aur `b` se khule order tak chain. To `a` khaali karigar se alternating steps se pahunchne layak ho, aur `b` khule order se. Dono search chalao aur size ka guna karo. In do sets ki jodi kabhi maujooda skill nahi hoti, warna matching maximum nahi hoti.

## Code likho

Input padho, `countLessons` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:karigar-one-lesson-one-more-or-run]]

Time complexity O(min(p, q) · (p + q + m)) hai aur extra space O(p + q + m) hai.

Aam galti: sirf abhi ke khaali karigar aur khule orders ginna, jo us ek plan par tika hai.

**Nayi edge tabhi madad karti hai jab uske dono sire unmatched chhode ja sakein.**
