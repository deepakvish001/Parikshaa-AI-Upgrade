## Samasya

**Wo k-va positive number batao jiske base b roop me digit d nahi aata.**

```text
Input     Output
5 2 100   1310
```

Sirf chaar digits 0, 1, 3 aur 4 chalte hain, to token base 4 me gine jaate hain. 100 base 4 me 1210 hai, aur digits ke naam badalne par 1310 milta hai.

## Samasya samjho

- `b` machine ka base hai aur `d` kharab digit.
- `k` token ko 1 se ginta hai.
- Jawab base `b` me print hota hai, to wo lambi string ho sakta hai.

> **Note:** Kharab digit 0 ho to case alag hai, kyunki zero ke liye koi symbol nahi bachta.

## Hal tak pahuncho

### Example 1: zero hi kharab digit hai

b = 4, d = 0 aur k = 7 lo. Digits 1, 2, 3 hain. 7 me se 1 ghatao, 6 bacha: 3 se remainder 0 hai, to digit 1, aur k 2 ho jaata hai. 1 ghatao, 1 bacha: digit 2, aur k 0. Ulta padho: 21. Sach me token 1, 2, 3, 11, 12, 13, 21 hain.

**Kyun ye example?** Ye wo step dikhata hai jo seedha conversion chhod deta hai: har digit par ek ghatta hai.

### Brute force

1 se gino aur digit d wale har number ko chhodo. 10^12 ke paas wale k par hazaar billion se zyada steps lagte hain.

### Optimal

b - 1 chalne wale digits ke saath token kram me theek b - 1 symbols se likhe numbers hain. 0 chalta ho to k ko base b - 1 me badlo aur har value x ko x-va chalne wala digit do. 0 kharab ho to symbols 1 se b - 1 tak hain, isliye har remainder se pehle 1 ghatao.

## Code likho

Input padho, `tokenNumber` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:counter-wheels-with-a-missing-run]]

Time complexity O(log k) hai aur extra space O(log k) hai.

Aam galti: d 0 hone par bhi seedha base conversion karna, ya 1 sirf ek baar ghatana.

**Kam digits matlab chhota base; zero gayab matlab har baar ek ghatao.**
