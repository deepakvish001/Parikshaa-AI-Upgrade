## Samasya

**Filter bank ke weights ki shape se ek output number aur ek input number ki taarein gino, aur starting spread do.**

```text
Input                        Output
3                            75 400 0.06488857
conv xavier 1 16 3 5 5       6 9 0.57735027
conv he-in 4 12 2 3          32 24 0.25000000
transposed he-in 1 8 6 2 2
```

Layer 2 ki shape 12, 2, 3 hai aur groups 4. Ek output number ko 2 · 3 = 6 taarein milti hain. Ek input number 12 / 4 = 3 output channels se 3 jagah par milta hai: 9 taarein.

## Samasya samjho

- Ek taar ek input number ko ek output number se jodti hai; wo weight nahi hai.
- Filter ki jagah uske saare sizes ka product hai, aur koi size na ho to 1.
- `transposed` mein shape mein input side pehle aata hai.

> **Note:** Deep learning libraries fan-out nikaalte waqt aksar groups ko chhod deti hain. Yahan hum asli taarein ginte hain, isliye groups dono taraf matter karte hain.

## Hal tak pahuncho

### Example 1: ek chhoti grouped layer

6 channels andar, 4 bahar, 2 groups, filter 5, kind `conv` lo. Shape 4, 3, 5 hai. Aane wali taarein: 3 · 5 = 15. Nikalne wali: 4 / 2 · 5 = 10. `xavier` se spread 2 / 25 ka root hai, lagbhag 0.2828.

**Kyun ye example?** Dono taraf alag hain, isliye adla-badli turant dikh jaati.

### Brute force

Channels ke saare pairs aur filter ki saari jagah par chalo aur wo gino jo channel 0 ko chhooti hain. Sabse badi layer mein ek billion se zyada steps lagte.

### Optimal

Filter sizes ko multiply karo. Shape ka doosra number pehle se ek hisse ki ginti hai; pehle ko groups se divide karo. Dono ko jagah se multiply karo. `conv` mein doosra fan-in hai, `transposed` mein pehla.

## Code likho

Input padho, `count_wires` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(number of filter sizes) hai aur extra space O(1) hai.

Aam galti: Dono channel numbers ko groups se divide karna, ya kisi ko bhi nahi. Dekho ki shape kaise likhi gayi hai.

**Ek number par taarein gino, table ke weights nahi.**
