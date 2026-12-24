## Samasya

**Har trip ka sabse chhota tank nikaalo jab trip ka ek leg limit se free hai.**

```text
Input     Output
4 3 3     500
1 2 500   -1
2 3 900   400
3 4 400
1 4
4 1
2 4
```

Ek hi route 1, 2, 3, 4 hai jiske legs 500, 900 aur 400 hain. Tanker 900 sambhalta hai, to bacha hua sabse lamba leg 500 jawab hai.

## Samasya samjho

- Tank har leg par alag limit lagata hai; lambaiyan kabhi judti nahi.
- Theek ek leg ko chhoot mil sakti hai, aur wo tum chunte ho.
- Ek hi leg wali trip ko tank chahiye hi nahi.

> **Note:** Bina tanker ke best route tanker ke saath bhi best ho ye zaroori nahi, isliye kisi ek route ka sabse lamba leg hata dena kaafi nahi.

## Hal tak pahuncho

### Example 1: tanker route badal deta hai

Legs lo: 1 se 2 30, 2 se 3 30 aur 1 se 3 800. Bina tanker jawab 30 hai. Tanker ke saath seedha leg free hai aur jawab 0.

**Kyun ye example?** Tanker ke saath best route wahi hai jo bina tanker sabse bura tha.

### Brute force

Har trip ke liye tank sizes chhote se bade tak try karo aur har baar network search karo, yaad rakhte hue ki tanker use hua ya nahi. 1000 trips ke liye ye bahut slow hai.

### Optimal

d[x][y] ko x se y ke sabse lambe leg ki sabse chhoti value maano. Wahi teen loops ise banate hain, do hisson ko max se jodo aur min se chuno. Leg u se v par tanker wali trip hai: a se u ka route, phir wo leg, phir v se b ka route. Ise max(d[a][u], d[v][b]) ka tank chahiye. Saare m legs try karo aur sabse chhota rakho. Koi leg kaam na kare to b tak pahunch nahi.

## Code likho

Input padho, `smallestTanks` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:cargo-tank-one-midair-refuel-run]]

Time complexity O(n³ + q · m) hai aur extra space O(n² + m) hai.

Aam galti: aadat se lambaiyan jod dena, ya bhoolna ki d[x][x] 0 hai, jisse free leg pehla ya aakhri ho pata hai.

**Ek special edge fix karo to dono taraf sadhaaran table lookup ban jaati hai.**
