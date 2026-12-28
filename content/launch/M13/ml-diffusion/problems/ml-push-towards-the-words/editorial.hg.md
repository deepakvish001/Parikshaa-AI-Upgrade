## Samasya

**Har print ke noise wale andaze ko shuruaati jawab se door, shabdon wale jawab ke aage tak dhakka do, phir failaav ka kuch hissa wapas laao.**

```text
Input        Output
1            2.666667 -1.333333
2 1 2 0.50   3.000000 -1.000000
1 3.00
2.00 0.00
1.00 1.00
5.00 5.00
0 7.00
1.00 2.00
3.00 -1.00
0.00 0.00
```

Dhakke se (4, -2) milta hai jiska failaav 3 hai, jabki shabdon wale jawab ka failaav 1 hai; scale kiye hue aur bina scale wale ka aadha aadha (2.666667, -1.333333) hai.

## Samasya samjho

- Strength har print ka apna number hai, poore batch ka ek nahi.
- Bachne wale shabd khaali start ki jagah lete hain; wo teesra dhakka nahi hain.
- Bina shabdon wala print dhakka aur scaling dono chhod deta hai.

> **Note:** Strength 1 shabdon wala jawab hi deta hai. 1 se kam mishran hai, 1 se zyada uske aage jaata hai.

## Hal tak pahuncho

### Example 1: do pixel ka ek print

words (3, 1), empty (2, 2), strength 2, mix 1. Dhakka (2, 2) + 2 * (1, -1) = (4, 0) hai. Uska failaav 2 aur words ka 1 hai, isliye result (2, 0) hai.

**Kyun ye example?** Isse dikhta hai ki scaling mean ko bhi hilati hai: mean 2 se 1 ho jaata hai.

### Brute force

Har print ke har number par jao. Ye sahi hai, par batch bada ho to Python mein dheema hai.

### Optimal

`mode` aur `strength` ko (N, 1, 1) shape do. Mask se start chuno, ek line sab print ko dhakka deti hai. Failaav channels aur pixels par ek saath nikaalo, axes bachao, aur divide se pehle flat rows ko sambhalo. Bina shabdon wale print aakhir mein result par rakh do.

## Code likho

Input padho, `push_to_words` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(N C P) hai aur extra space O(N C P) hai.

Aam galti: Har channel ka failaav alag nikaalna. Tab har colour ka apna ratio hota hai aur print ke colours badal jaate hain.

**Shuruaat, dhakka, har picture ka ek ratio; aur bina shabdon wali rows ko chhedo mat.**
