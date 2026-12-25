## Samasya

**Miners raaston aur poore hisson me aane ke baad wo cave batao jiska total walk sabse kam hai.**

```text
Input     Output
5 6       2
1 1 2 2   1
1 4 5 3   2
3
2 3 9
3
2 1 1
3
```

Doosre sawaal me 18 me se 9 miners cave 2 ke neeche ke hisse me hain. Ye theek aadha hai, to cave 1 se cave 2 jaane me kuch nahi bachta, aur barabari me cave 1 jeetti hai.

## Samasya samjho

- Kind 1 ki line raaste me jodti hai, kind 2 ki line poore hisse me.
- Miners ki ginti 10^14 se upar ja sakti hai.
- Koi miner nahi to answer cave 1 hai.

> **Note:** Sirf hisson ke miners matter karte hain, asli total walk kabhi nahi chahiye.

## Hal tak pahuncho

### Example 1: chaar caves ki line

Caves 1, 2, 3, 4 ek line me hain, miners 2, 0, 1, 4. Total 7 hai. Hisson me 7, 5, 5 aur 4 hain, sab 3.5 se zyada. To answer cave 4 hai: uska cost 6 + 1 = 7 hai, aur cave 3 ka 4 + 4 = 8.

**Kyun ye example?** Isse dikhta hai ki jab tak hisse me aadhe se zyada hain, hum neeche jaate hain, khaali cave ke paar bhi.

### Brute force

Har cave try karo aur saare walks jodo. 50000 caves ke liye ek hi sawaal me billions of steps lagte hain.

### Optimal

Room ko cave `c` me neeche le jaane se `c` ke neeche ke har miner ka ek tunnel bachta hai aur baaki har miner ka ek badhta hai. To jab tak hisse me aadhe se zyada hain, neeche jao. Caves ko walk order me number do, heavy child pehle: raaste O(log n) blocks hain aur har hissa ek block. Ek Fenwick pair blocks me jodta hai aur prefix sums deta hai. Answer ke hisse me aadhe se zyada hain, to order ka beech wala miner usi me hai. Use Fenwick tree par neeche chalkar dhoondho. Uski cave se un chains ko jump karo jinke head me kam hain, phir chain ke andar search karo.

## Code likho

Input padho, `lampRoom` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:lamp-room-nearest-to-all-miner-run]]

Time complexity O((n + q) · log² n) hai aur extra space O(n) hai.

Aam galti: sirf us child me neeche jaana jisme sabse zyada caves hain. Faisla miners karte hain, caves nahi.

**Jis block me aadhe se zyada weight ho, beech wali unit hamesha usme hoti hai, to beech batata hai ki kahan dekhna hai.**
