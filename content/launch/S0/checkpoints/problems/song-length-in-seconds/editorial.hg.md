## Samasya

**Gaane ki minutes aur seconds wali lambai ko seconds me badlo aur dono ek line me dikhao.**

```text
Input   Output
3 35    3 min 35 sec = 215 sec
```

Gaana 3 minute 35 second ka hai. Teen minute 180 seconds hain. 35 jodne par 215, to line 215 sec par khatam hoti hai.

## Samasya samjho

- Pehla number minutes hai, doosra seconds.
- Seconds 60 se kam hain.
- Line me input ke dono numbers dobara aate hain aur total judta hai.

> **Note:** Words `min` aur `sec` small letters me hain, aur `=` ke dono taraf space hai.

## Hal tak pahuncho

### Example 1: ek chhota jingle

Maan lo input `2 10` hai. Do minute 120 seconds hain. 10 extra seconds jodne par 130 aata hai. To line `2 min 10 sec = 130 sec` hai.

**Kyun ye example?** Seconds zero nahi hain, to unhe chhodne par alag aur galat total aata hai.

### Brute force

Total me har minute ke liye 60 ek baar jodo aur phir seconds jodo. Zyada se zyada 20 minutes hain to ye tez hai, par ek multiplication wahi baat keh deta hai.

### Optimal

Ek minute me hamesha 60 seconds hote hain. To `m * 60 + s` nikaalo aur variable me rakho. Phir ek line print karo jisme dono input numbers, words aur total ho. Har space check karo: number aur uske word ke beech ek, aur equals sign ke dono taraf ek.

## Code likho

Input pehle se padha hua hai. Baaki program comment ki jagah likho.

[[code-tabs]]

## Jaancho aur seekho

[[visual:song-length-in-seconds-run]]

Time complexity O(1) hai aur extra space O(1) hai.

Aam galti: 60 ki jagah 100 use karna, kyunki ghadi paise ki tarah nahi ginti. `=` ke aas paas ke spaces bhi check karo.

**Jodne se pehle sab kuch ek hi unit me badlo.**
