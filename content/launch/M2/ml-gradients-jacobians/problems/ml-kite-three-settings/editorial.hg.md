## Samasya

**Har patang ke liye position ke slopes ki table, us table se badlaav ka andaaze wala move, aur wo sach se kitna door girta hai, ye batao.**

```text
Input            Output
1                0.000000 0.000000 1.745329 1.000000 0.000000 0.000000 0.000000 1.745329 0.000000
2                0.000000 2.000000 0.000000 0.000000
100 0 0 2 0 0    0.000000 0.000000 1.745329 1.000000 0.000000 0.000000 0.000000 1.745329 0.000000
100 0 0 0 0 10   17.453293 0.000000 0.000000 1.521799
```

100 m ki samtal dor par ek degree patang ko 1.745329 m hilata hai, isliye 10 degrees ka andaaza seedhi line mein 17.45 m hai, asli mod se 1.52 m door.

## Samasya samjho

- `J` ki row ek coordinate hai, column ek setting.
- Sirf dor badle to miss 0 hai, kyunki position `L` ke saath seedhi line mein badhti hai.
- Andaaze wala move sirf badlaav se pehle ke slopes leta hai.

> **Note:** Angle ka badlaav aadha karo to miss lagbhag ek chauthai reh jaata hai. Ye sahi Jacobian ki nishani hai.

## Hal tak pahuncho

### Example 1: 45 degrees par patang

L = 20, u = 45, c = 0. `L` ka column (0, 0.7071, 0.7071) hai. `u` ka column (0, −14.142, 14.142) guna π/180 hai, yaani (0, −0.2468, 0.2468). 1 metre aur 1 degree ke badlaav par move (0, 0.4603, 0.9539) hai.

**Kyun ye example?** Compass 0 ho to east wali row aasan hai, aur dono tarah ki units dikhti hain.

### Brute force

Patang ek ek karke lo aur nau mein se har slope ek setting ko zara sa hila kar nikalo. Yaani 4,000 mein se har patang ke liye position ke teen aur calls.

### Optimal

Teeno formulas ka derivative haath se nikalo. Cosine minus sine banta hai, sine cosine banta hai, aur har angle column ko π/180 ka factor milta hai. Saari patangon ki nau jagah poore columns se bharo, phir table `i` ko badlaav `i` se guna karo. Shuruaat plus move ki tulna nayi settings par position ke formula se karo.

## Code likho

Input padho, `kite_moves` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(n) hai aur extra space O(n) hai.

Aam galti: Units bhool jaana. Sine ke andar `np.radians` kaafi nahi hai; slope khud bhi per degree hona chahiye.

**Jacobian rates ki table hai, isliye har column apni unit lekar chalta hai.**
