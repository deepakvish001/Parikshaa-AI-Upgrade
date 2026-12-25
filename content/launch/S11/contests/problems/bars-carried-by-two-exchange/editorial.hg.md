## Samasya

**`W` tak ke total wazan wale exchanges se ban sakne wali aage se sabse halki line nikaalo.**

```text
Input       Output
5 10        2 3 9 5 6
6 3 9 2 5
```

Sabse halki chhad 2 ki hai. 6, 3, 2 aur 5 wali chhadein uske saath uth sakti hain, 9 wali nahi. To chaar stands me kram se 2, 3, 5, 6 aate hain aur 9 teesre par rehta hai.

## Samasya samjho

- Exchange kinhi bhi do stands ke beech ho sakta hai, sirf padosiyon me nahi.
- Had un do chhadon par hai jo uthayi ja rahi hain, to ye wazan par nirbhar hai, jagah par nahi.
- Jo chhad sabse halki ke saath nahi uth sakti, wo kisi ke saath nahi uth sakti.

> **Note:** Jo do chhadein seedhe kabhi nahi badli ja sakti, wo bhi jagah badal sakti hain.

## Hal tak pahuncho

### Example 1: beech me ek madadgaar

`W` = 10 aur wazan 8, 9, 1 lo. 8 ko 1 se badlo, to 1, 9, 8. 1 ko 9 se badlo, to 9, 1, 8. 1 ko 8 se badlo, to 9, 8, 1. Yani 8 aur 9 ki jagah badal gayi.

**Kyun ye example?** Isse dikhta hai ki sabse halki chhad wo swap karwa deti hai jo do bhaari chhadein khud nahi kar sakti.

### Brute force

Allowed exchanges se ban sakne wali har line dekho. Aisi `n!` tak ho sakti hain, 100000 chhadon ke liye namumkin.

### Optimal

Maano sabse chhota wazan `m` hai. Jis chhad me `a + m > W` hai wo kabhi nahi badli ja sakti. Baaki har chhad sabse halki se badli ja sakti hai, aur aise swaps se koi bhi kram ban sakta hai. To un chhadon ko ikattha karo, sort karo, aur unhi stands me wapas rakho jahan se aayi thi.

## Code likho

Input padho, `lightestRow` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:bars-carried-by-two-exchange-run]]

Time complexity O(n log n) hai aur extra space O(n) hai.

Aam galti: sirf seedhe exchanges try karna, ya koi ek exchange possible dekh kar poori line sort kar dena.

**Jab swap par shart ho, to wo item dhoondo jo har hil sakne wale item se swap ho sake.**
