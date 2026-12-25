## Samasya

**Har counter se ek saath kaise poochhein aur bill phir bhi items ke order mein kaise banayein?**

```text
Input         Output
3             ask rice
rice 2 40 5   ask oil
oil 1 150 2   ask soap
soap 3 20 4   got oil
              got soap
              got rice
              bill: 80 150 60
              total: 290
```

Teeno sawaal kisi bhi jawab se pehle jaate hain. Oil ka delay sabse chhota hai, phir soap, phir rice, isliye `got` lines isi order mein hain. Totals items ke order mein hi rehte hain: 80, 150, 60.

## Samasya samjho

- `ask` lines batati hain ki tumhare code ne call kab shuru ki.
- `got` lines batati hain ki counter ne jawab kab diya.
- Agar koi `ask` kisi `got` ke baad aaye, to calls saath shuru nahi hui thi.

> **Note:** jawab tabhi aata hai jab tumhare code ke paas chalane ko kuch na bacha ho.

## Hal tak pahuncho

### Example 1: do mithaiyon ka bill

`ladoo` (delay 9) aur `barfi` (delay 1) lo. `map` pehle `ladoo` ka callback chalata hai, jo `askPrice` call karke `await` par ruk jaata hai. Phir `barfi` ke liye yahi. `barfi` pehle jawab deta hai, phir `ladoo`. `Promise.all` har value ko uski apni position par rakhta hai, isliye bill mein `ladoo` pehle hi rehta hai.

**Kyun ye example?** tez counter list mein doosra hai, isliye aane ka order aur items ka order alag hain.

### Brute force

`for` loop likho aur usme `await askPrice` karo. Numbers sahi aate hain, par loop har `await` par rukta hai, isliye 2000 slow counters ka waiting time ek ke baad ek judta jaata hai.

### Optimal

Async function call karne par wo pehle `await` tak chalta hai aur turant promise lauta deta hai. Isliye `items.map(async ...)` saare sawaal ek hi baar mein shuru kar deta hai. Phir `await Promise.all(...)` sabka wait karta hai aur position ke hisaab se array deta hai. Koi sorting ya index ka hisaab nahi chahiye. Khali array se khali array hi milta hai.

## Code likho

Input padho, `fetchBill` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(n) hai aur extra space O(n) hai.

Aam galti: async callback ke saath `forEach` chalana aur array turant return kar dena; tab tak kuch aaya hi nahi hota.

**Pehle sab shuru karo, ek baar wait karo, aur order `Promise.all` par chhodo.**
