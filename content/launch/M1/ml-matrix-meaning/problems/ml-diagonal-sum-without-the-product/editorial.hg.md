## Samasya

**Do tables ke product ki middle line ka sum nikaalo, product banaye bina, aur gino ki kitna kaam bacha.**

```text
Input     Output
1         790.0000 6
2 3
2 1 0
1 0 4
100 150
200 50
80 60
```

Do singers ko 400 aur 390 milte hain, saath mein 790. Product ke andar 12 multiplications hain, aur unmein se sirf 6 pay ke hain.

## Samasya samjho

- `A` ki row i aur `B` ka column i ek hi singer ke hain.
- Gaanon ki ginti singers se zyada ya kam ho sakti hai.
- Ek singer ho to product ek hi number hai, isliye kuch nahi bachta.

> **Note:** Gaanon se shuru karo to bhi yahi jode aate hain. Isiliye AB ka trace aur BA ka trace hamesha ek hi number hote hain.

## Hal tak pahuncho

### Example 1: do singers aur ek gaana

Ghante 3 aur 2, rate 10 aur 40. Pay 30 aur 80, total 110. Poore product mein 3 · 40 aur 2 · 10 bhi hain, jo kisi ne nahi maange. Isliye 4 - 2 = 2 multiplications bache.

**Kyun ye example?** Ye itna chhota hai ki product ki do bekaar jagah saaf dikhti hain.

### Brute force

Singers par loop aur uske andar gaanon par loop. Ye sahi p · q steps karta hai, par Python mein ek ek karke.

### Optimal

Total ko double sum ki tarah likho. Usmein `A` ki jagah (i, j) aur `B` ki jagah (j, i) ka product ek ek baar aata hai. `B` ko palat do, dono tables ko jagah jagah multiply karo aur sab jod do. Kaam p · q hai, isliye p · p · q - p · q bachta hai.

## Code likho

Input padho, `total_pay` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(p q) hai aur extra space O(p q) hai.

Aam galti: `B` ko palte bina `A` aur `B` ko jagah jagah multiply karna. Dono square hon to koi error nahi aata, bas total galat hota hai.

**Bada table banane se pehle poochho ki uski kaunsi jagah padhoge.**
