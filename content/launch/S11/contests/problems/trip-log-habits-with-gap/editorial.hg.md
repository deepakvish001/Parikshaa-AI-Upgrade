## Samasya

**Har g ke liye wo alag runs gino jo do baar aate hain aur beech me kam se kam g trips hon.**

```text
Input   Output
5 3     3
abcab   2
0 2 3   0
```

abcab me sirf a, b aur ab do baar aate hain. ab ki copies ke beech ek letter hai, a aur b ke beech do. Isliye g = 2 par do runs bachte hain aur g = 3 par koi nahi.

## Samasya samjho

- Do jagahein overlap nahi kar sakti, g = 0 par bhi.
- Run ek hi baar gina jaata hai.
- Sirf pehli aur aakhri jagah maayne rakhti hai, kyunki wo sabse door hain.

> **Note:** Length L ka run aadat tab hai jab aakhri start − pehla start ≥ L + g.

## Hal tak pahuncho

### Example 1: kai repeats wala chhota log

abaaba lo. Run a, starts 0, 2, 3, 5 par hai: spread 5, jagah 5 − 1 = 4. Run ab starts 0 aur 3 par hai, jagah 1. Run aba starts 0 aur 3 par hai, jagah 0. Isliye aba sirf g = 0 par aadat hai.

**Kyun ye example?** Same start wale runs ko alag length par alag jagah milti hai, isliye lengths ki poori range ek saath sambhali jaati hai.

### Brute force

Har run ko uske pehle aur aakhri start ke saath likho. n = 50000 par ye lagbhag ek billion hain.

### Optimal

Suffixes sort karo aur LCP values lo. Har LCP interval me lo+1 se hi length ke runs hain jo theek usi interval ke suffixes par shuru hote hain, to sabka ek hi spread d hai. Length L g ke liye tab gini jaati hai jab L ≤ d − g, yaani max(0, d − lo − g) − max(0, d − hi − g) runs. Ek array me d − lo par +1 aur d − hi par −1 rakho. Peeche se do running sums har g ka jawab de dete hain.

## Code likho

Input padho, `countHabits` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:trip-log-habits-with-gap-run]]

Time complexity O(n log² n + q) hai aur extra space O(n) hai.

Aam galti: parent depth sirf stack se lena. Agli LCP value zyada gehra parent ho sakti hai.

**Runs ko LCP interval se group karo, aur threshold wale sawaal ko array ke sum me badlo.**
