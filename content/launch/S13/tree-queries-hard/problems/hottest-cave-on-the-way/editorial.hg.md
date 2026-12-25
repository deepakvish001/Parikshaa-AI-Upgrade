## Samasya

**Raaste ki sabse badi heat batao, jabki har cave ki heat apni speed se badalti hai.**

```text
Input     Output
5 7       6
1 1 2 2   15
1 4 3     0
1 3 5     -6
2 4 3
1 5 -2
2 4 3
2 5 2
2 5 5
```

Minute 3 par cave 4 ki heat 6 aur cave 3 ki 5 hai. Minute 5 par cave 3 aage nikal chuki hai, 15 aur 12, jabki kisi ki speed nahi badli.

## Samasya samjho

- Heat kabhi achanak nahi badalti; sirf speed badalti hai.
- Time sirf aage jaata hai, har line par ek minute.
- Heat negative ho sakti hai, to maximum ko 0 se shuru mat karo.

> **Note:** Heat 5 billion tak jaati hai, to 32 bits kaafi nahi.

## Hal tak pahuncho

### Example 1: ek chain ki do caves

Minute 4 par cave A ki heat 20 aur speed 2 hai, cave B ki heat 9 aur speed 5. Lead 11 hai aur har minute 3 ghat-ti hai. 3 minute baad wo ab bhi 2 hai, 4 minute baad B zyada garam hai. To match A ko winner rakhta hai aur minute 4 + 11 // 3 + 1 = 8 likh leta hai. Minute 7 tak kisi ko ye match dekhna nahi padta.

**Kyun ye example?** Match ka result kuch time ke liye pehle se pata hota hai.

### Brute force

Har raaste par chalo: 50000 guna 75000 caves tak.

### Optimal

Mine ko heavy chains me kaato, har ek par ek tournament tree. Match apna winner rakhta hai aur wo pehla minute jab uske subtree ka koi match palat sakta hai. Nayi speed is cave ke upar ke matches dobara khelti hai. Sawaal har chain ke O(log n) nodes leta hai aur node ko tabhi theek karta hai jab uska minute aa gaya ho, aur neeche sirf wahan jaata hai jahan zaroori ho. Jab do caves jagah badalti hain, to dheemi cave tez cave se match haarti hai, aur speed ke do badlaavon ke beech ye kam hi hota hai: average O(log² n) per line.

## Code likho

Input padho, `hottestOnRoute` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:hottest-cave-on-the-way-run]]

Time complexity O((n + q) · log² n) hai aur extra space O(n) hai.

Aam galti: sirf match ka apna minute rakhna, subtree ka sabse chhota nahi.

**Ye mat poochho ki aage kaun hai; poochho ki leader kab tak safe hai.**
