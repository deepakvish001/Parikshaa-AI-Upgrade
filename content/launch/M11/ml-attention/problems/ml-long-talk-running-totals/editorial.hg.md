## Samasya

**Har listener ko uski charcha mein ab tak kahi gayi values ka weighted mean do, saare weights ki table banaye bina.**

```text
Input   Output
1       10.000000
2 2 1   7.000000
1 0
1 0
0 1
0 1
1 -1
10
2
```

Listener 2 ke weights values 10 aur 2 ke liye 5 aur 3 hain, aur 56 ko 8 se divide karne par 7 aata hai.

## Samasya samjho

- $\phi$ har number par alag lagta hai aur kabhi 0 nahi hota, isliye neeche ka sum kabhi 0 nahi hota.
- Listener khud ko sunta hai par baad wale kisi ko nahi.
- `start` row ko aisi charchaon mein kaatta hai jo ek doosre ko nahi suntin.

> **Note:** Softmax ke weights aise nahi toot sakte: dot product ka `exp` do chhoti lists ka dot product nahi hota. Speed ki keemat hai thodi naram, kam teekhi attention.

## Hal tak pahuncho

### Example 1: notebook mein do nishaan

Maano `d = 1`, mapped keys 1, 3 aur values 6, 2. Speaker 1 ke baad totals 1 aur 6 hain; speaker 2 ke baad 4 aur 12. Jis listener ki mapped query 5 hai use 5 · 12 / (5 · 4) = 3 milta hai, wahi jo (5 · 6 + 15 · 2) / 20 deta hai.

**Kyun ye example?** Isse dikhta hai ki totals ne kabhi poocha hi nahi ki listener kaun hai.

### Brute force

Har listener ke liye har weight nikalne mein 20,000 speakers par kareeb 200 million dot products lagte hain, aur table 3.2 GB maangti hai.

### Optimal

Neeche ke sum mein mapped query common factor hai, isliye mapped keys ka sum kaafi hai. Upar ke sum mein wahi factor nikalne par `d` by `m` ki table bachti hai: har mapped key guna uski value ka sum. Dono ko har charcha ke andar running totals ki tarah banao, har jagah ki mapped query se multiply karo aur divide karo. Kaam `n` ke saath seedhi line mein badhta hai.

## Code likho

Input padho, `long_talk` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(n d m) hai aur extra space O(n d m) hai.

Aam galti: Totals ko agli charcha mein bhi chalne dena. Uske pehle speaker ko sirf khud ko sunna chahiye.

**Brackets ki jagah badlo: pehle speakers par sum karo, sawaal sabse aakhir mein poocho.**
