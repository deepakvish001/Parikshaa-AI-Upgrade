## Samasya

**Har bill ko us branch ke kaam ke din ke neeche rakho jisne use banaya.**

```text
Input
1
{"first": "2026-03-16", "last": "2026-03-16", "branches": [{"name": "Kothrud", "clock": 330, "day_starts": 240}], "bills": [{"branch": "Kothrud", "at": "2026-03-16T12:15:00Z", "paise": 12000}, {"branch": "Kothrud", "at": "2026-03-16T10:00:00Z", "paise": 45000}]}

Output
{"Kothrud": [{"bills": 2, "day": "2026-03-16", "opened": "15:30", "paise": 57000}]}
```

Dono bills dopahar ke hain, din ki shuruaat se door. Din UTC mein kaato ya deewar ghadi par, wo Monday mein hi aate hain, isliye ye report hamesha sahi thi.

## Samasya samjho

- `clock` UTC ko deewar ke time mein badalta hai, aur `day_starts` din ki shuruaat ko khiskata hai.
- Store se poochi gayi window aur report ki dates ek hi din maanein.
- Bina bill wale din ki bhi row hoti hai.

> **Note:** Jo ghadi garmiyon mein badalti hai use asli time zone chahiye, Python mein `zoneinfo`, minutes ka ek tay number nahi. Customer se poochho ki unki kaunsi branches mein aisa hai.

## Hal tak pahuncho

### Example 1: ek time, do branches

Sunday ko UTC mein 23:00 baje hain. Kolkata mein deewar Monday 04:30 dikhati hai, 04:00 ki shuruaat ke baad, isliye bill Monday ka hai. Dubai mein wo Monday 03:00 dikhati hai, shuruaat se pehle, isliye bill Sunday ka hai.

**Kyun ye example?** Ek hi pal ke do sahi jawab hain, aur kaunsa, ye sirf branch bata sakti hai.

### Brute force

Saare times ko deewar ghadi ke seconds mein badlo. Har date ke liye saare bills mein se wo dhoondo jo do shuruaaton ke beech hain. Ye sahi hai, par har din ke liye har bill ek baar padhta hai.

### Optimal

Window deewar par nikalo: `first` ke `day_starts` se `last` ke agle din ke `day_starts` tak. Dono siron se `clock` ghatao aur store se ek baar poochho. Har bill mein `clock` jodo, `day_starts` ghatao, aur jo date bache wahi uska kaam ka din hai.

## Code likho

Input padho, `daily_report` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(d + b) per branch hai aur extra space O(d) hai.

Aam galti: Sirf har bill ki date theek karna. Mahine ka beech sahi ho jaata hai, par pehli subah ab bhi gayab hai, kyunki store se wo kisi ne maangi hi nahi.

**Din customer ki ghadi par kaato, sawaal mein bhi aur jawab mein bhi.**
