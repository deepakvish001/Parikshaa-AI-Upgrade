## Samasya

**Wo total aur sabse lamba time batao jab kam se kam k alag drivers busy hon.**

```text
Input     Output
6 2       13 10
1 0 10
1 5 20
2 8 14
3 12 18
2 30 35
3 32 40
```

Drivers 1 aur 2, phir 1 aur 3, milkar 8 se 18 cover karte hain, aur drivers 2 aur 3, 32 se 35.

## Samasya samjho

- Time half open hai: ride `[s, e)` `e - s` minute chalti hai.
- Ek driver ki overlap karti do rides ek hi busy driver hain.
- Ek minute par drivers ka badalna stretch nahi todta.

> **Note:** Drivers ke bajaye rides ginna aam trap hai.

## Hal tak pahuncho

### Example 1: ek shared ride aur doosra driver

Driver 1 ki rides 0 se 6 aur 2 se 9 lo, driver 2 ki 4 se 12, aur k = 2. Driver 1 ek tukda 0 se 9 hai. Dono drivers 4 se 9 busy hain, to jawab 5 aur 5.

**Kyun ye example?** Rides ginne par minute 2 par hi do busy drivers dikhte.

### Brute force

Do times ke beech har gap ke liye saari rides check karo. 30000 rides me ye karib do billion checks hain.

### Optimal

Rides ko driver aur start se sort karke har driver ke overlaps merge karo. Har tukda start par +1 aur end par -1 deta hai. Ends ko time ke kram me chalo: naye time ke events lagane se pehle, count k ya zyada ho to gap total aur chalu stretch me jodo, warna stretch reset karo.

## Code likho

Input padho, `busyMinutes` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:minutes-with-enough-drivers-bu-run]]

Time complexity O(n log n) hai aur extra space O(n) hai.

Aam galti: Ek hi minute ke do events ke beech count dekhna, jo chalte stretch ko kaat deta hai.

**Pehle har pehchaan ko ek baar ginwao, phir sweep karo.**
