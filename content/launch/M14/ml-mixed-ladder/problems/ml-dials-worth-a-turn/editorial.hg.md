## Samasya

**Nayi rows par fit kiye weights ka mark do, aur ye ki har dial ke saath mark kitni tezi se badalta hai, jab fit dial ke peeche chalta hai.**

```text
Input   Output
2       1.000000 1.000000
2 1 1   16.000000 8.000000
0
1 2
-1 -2
1 2
2 1 1
0
3 12
1 8
0 4
```

Weight 1 wahan 1 guess karta hai jahan sach 2 hai. Dial badhe to weight chhota aur error bada hota hai, isliye slope positive hai.

## Samasya samjho

- Mark mein dials hain hi nahi; wo sirf weights ke zariye asar karte hain.
- Ek dial ek weight ko dhakka deta hai, par saare weights aur base hilte hain.
- Dial exponent mein hai, isliye uska charge factor bankar wapas aata hai.

> **Note:** Zara sa ghuma kar dobara fit karne se slope mota mota milta hai, aur har dial ke liye ek fit chahiye.

## Hal tak pahuncho

### Example 1: ek column, ek dial

x² ka mean 3 hai, x·y ka mean 8, base ki zaroorat nahi, dial 0. To w = 8 / (3 + 1) = 2. Nayi row x = 1, y = 5 ka error -3 aur mark 9 hai. Mark ka w mein slope 2 · (-3) · 1 = -6 hai; 4 se divide karne par -1.5. Dial ka slope -(1 · 2 · (-1.5)) = 3 hai.

**Kyun ye example?** Formula ka har hissa ek baar aata hai: khinchaav, ek division, charge aur weight.

### Brute force

Har dial ke liye dobara fit karo. 800 columns par ye 801 unknowns wale 800 systems hain.

### Optimal

Sabse achhe weights par pehle formula ka slope zero hai. Dial j ghumane par bhi zero rehta hai, isliye H guna chaal barabar hai minus charge guna weight j, jagah j par. Mark ka badlaav hai weights mein uska slope guna ye chaal. H symmetric hai, isliye H u = wo slope ek baar solve karo. Phir dial j ka slope -(charge j · weight j · u j) hai. H columns ke products ka mean plus charges hai, base ke liye zero.

## Code likho

Input padho, `dial_slopes` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(n · d^2 + d^3) hai aur extra space O(d^2) hai.

Aam galti: Ye sochna ki sirf dial ka apna weight hilta hai. Baaki weights uska kuch kaam le lete hain, aur isse sign tak badal sakta hai.

**Jab bahut saari wajah ek number mein milti hain, to us number se peeche chalo.**
