## Samasya

**Naapo ki sirf kismat se sabse bada total kitna ho jaata hai, aur har tweak ko aisi p-value do jo baaki tweaks ko bhi ginti hai.**

```text
Input      Output
1          0.666667 3.000000
3 2        1 3
50 52 47   1 4
54 55 49   1 3
55 51 48
```

Asli best 9 / 3 = 3 photos per seed hai. 8 worlds ke sabse bade totals ka jod 16 hai, isliye sirf kismat 16 / 8 / 3 = 0.666667 deti hai.

## Samasya samjho

- Ek sign ek seed ka hai aur saare tweaks par lagta hai, isliye saath hilne wale tweaks saath hi rehte hain.
- Asli world bhi gini jaati hai, isliye koi count 0 nahi aur koi p-value $1 / 2^n$ se kam nahi.
- Step count own count aur full count ke beech rehta hai.

> **Note:** 5 seeds ke saath sabse chhoti p-value 1 / 32 ho sakti hai. 5 se kam seeds kabhi 0.05 tak nahi pahunchte, jeet kitni bhi badi ho.

## Hal tak pahuncho

### Example 1: do seeds, do tweaks

Tweak A ke differences 3 aur 1 hain, tweak B ke 2 aur -2. Total 4 aur 0 hain. Chaar worlds mein A 4, -2, 2, -4 deta hai aur B 0, -4, 4, 0. Sabse bade total 4, -2, 4, 0 hain, isliye luck 6 / 4 / 2 = 0.75 hai. A ka full count 2 hai, own count 1.

**Kyun ye example?** Akele A ki barabari sirf asli world karti hai. B bhi daud mein ho to ek aur world kismat se 4 tak pahunchti hai.

### Brute force

Har world mein jao, har total jodo aur loops se sabse bada dhoondo. Sabse bade input mein 16 terms tak ke lagbhag 4 million totals hain.

### Optimal

Signs guna differences ek matrix product mein saare totals deta hai. Columns ko ghatte asli total mein lagao. Aakhri column se pehle tak chalta maximum har world mein jagah $i$ se $m$ tak ka sabse bada total ek saath deta hai. Gino, aur counts par chalta maximum unhe girne se rokta hai.

## Code likho

Input padho, `lucky_best` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(2^n m n) hai aur extra space O(2^n m) hai.

Aam galti: Har tweak ke sign alag alag palatna, ya p-value ko tweaks ki ginti se guna karna. Dono bhool jaate hain ki tweaks ke seeds aur base ek hi hain, isliye unki kismat bhi judi hui hai.

**Kai mein se sabse achhe ko us sabse achhe se jeetna hai jo kismat kai ko de deti hai.**
