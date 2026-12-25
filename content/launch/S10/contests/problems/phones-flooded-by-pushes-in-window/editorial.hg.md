## Samasya

**Log ke bahut se hisson ke liye wo phones gino jinhe hisse ke andar d minutes me k pushes mile.**

```text
Input     Output
6 3 2 5   1
1 7       0
2 9       0
4 7
20 9
30 7
33 7
1 6
4 5
2 2
```

Sirf phone 7 ke do pushes paas hain, entries 1 aur 3 par, aur sirf hissa 1..6 dono rakhta hai.

## Samasya samjho

- Saare k pushes hisse ke andar hone chahiye.
- Phone ek hi baar gina jaata hai, chahe uske kitne bhi paas group hon.
- Ek phone ke pushes log me saath saath nahi hote.

> **Note:** Agar kisi phone ke koi k pushes paas hain, to unme se pehle se shuru hone wale lagataar k pushes bhi paas hain aur hisse ke andar hi rehte hain.

## Hal tak pahuncho

### Example 1: ek phone, k = 2

Ek phone ke pushes entries 1, 2 aur 5 par hain, aur sirf 1 aur 2 paas hain. Achha group entry 1 se shuru hota hai. Hissa 1..5 use ginta hai, 2..5 nahi.

**Kyun ye example?** Baad ke door wale pushes purane achhe group ko hata nahi sakte.

### Brute force

Har sawaal ke liye hissa dobara padho aur har phone check karo. Ye lagbhag 9 · 10^8 steps hain.

### Optimal

Log ek baar padho. Entry r aane par us phone ke k pushes ka wo group dekho jo r par khatam hota hai. Agar wo paas hai, to is phone ka ab tak ka sabse naya start wahi hai. Hisse l..r me achha group tabhi hai jab ye sabse naya start kam se kam l ho. Har phone ka ek mark us position par Fenwick tree me rakho aur r par khatam hone wale har sawaal ke liye l se aage ke marks gino.

## Code likho

Input padho, `floodedPhones` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:phones-flooded-by-pushes-in-wi-run]]

Time complexity O((n + q) log n) hai aur extra space O(n + q) hai.

Aam galti: group ke end par mark lagana, ya naye pushes door hone par phone ko bhool jaana.

**"l..r ke andar koi group hai?" ke liye r badhate hue sabse naya start rakho.**
