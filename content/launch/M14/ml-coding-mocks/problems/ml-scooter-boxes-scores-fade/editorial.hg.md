## Samasya

**Boxes ek ek karke chuno, aur har pick un boxes ka score ghataye jinse uska overlap hai.**

```text
Input                 Output
2                     3
3 cut 0.3 0.1 3       0 0.900000
0 0 10 10 0.9000      2 0.500000
0 0 10 5 0.8000       1 0.400000
20 20 30 30 0.5000    2
2 smooth 0.5 0.05 2   1 0.600000
0 0 4 4 0.5000        0 0.067668
0 0 4 4 0.6000
```

Box 1 ka score 0.8 se shuru hota hai par box 0 uska aadha le leta hai. 0.4 ke saath wo ab akele box 2 ke 0.5 se peeche hai.

## Samasya samjho

- Likha hua score ghata hua score hai, pehla wala nahi.
- Cut rule mein `value` ke barabar overlap se kuch nahi badalta.
- Chuna gaya box khel se baahar hai aur phir kabhi nahi ghatta.

> **Note:** Purana rule isi ka sabse sakht roop hai: wahan padosi ka factor seedha 0 hai.

## Hal tak pahuncho

### Example 1: do boxes ke beech ek box

Boxes P aur Q ek doosre ko nahi chhoote, R ka dono se overlap ek tihaai hai. Scores 0.9, 0.8 aur 0.7, cut rule, value 0.1. P chuna gaya aur R 0.4667 hua. Q chuna gaya aur R 0.3111 hua. R sabse baad mein 0.3111 ke saath chuna gaya.

**Kyun ye example?** Isse dikhta hai ki ghatna har round mein judta jaata hai.

### Brute force

Har pick ke liye bache hue boxes ki list dekho aur unhe ek ek karke ghatao. 3000 boxes par ye seedhe loop mein kareeb 9 million overlaps hain.

### Optimal

Rounds ek doosre par tike hain, isliye wo loop hi rahenge. Ek round ke andar aisa kuch nahi: chune gaye box ke sabse overlaps ek array operation hain, aur guna bhi. Chune gaye score ko -1 kar do, jo har floor se neeche rehta hai.

## Code likho

Input padho, `fade_and_pick` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(n * keep) hai aur extra space O(n) hai.

Aam galti: Ek baar sort karke usi list par chalna. Purane rule mein ye sahi hai, kyunki scores badalte nahi, par yahan galat hai.

**Jab ek chunaav scores badal de, to agle chunaav se pehle scores phir se dekho.**
