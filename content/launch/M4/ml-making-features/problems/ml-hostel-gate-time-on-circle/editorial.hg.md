## Samasya

**Har entry ke time aur date ko circle par point banao, aur nikaalo ki wo gate band hone ke time se kitne minute door hai.**

```text
Input            Output
1                0.000000 1.000000 0.000000 1.000000 120.000000
3 1320           1.000000 0.000000 0.000000 -1.000000 480.000000
2024 1 1 0 0     -0.130526 0.991445 0.000000 1.000000 90.000000
2024 7 2 6 0
2023 1 1 23 30
```

06:00 par din ka chauthai hissa nikal chuka hai, isliye point (1, 0) hai. Gate minute 1320 par band hota hai, aur wahan se 06:00 tak aadhi raat se pehle 2 ghante aur baad mein 6 hain: 480 minute.

## Samasya samjho

- Date usse pehle ke poore din ginti hai, isliye 1 January har saal (0, 1) deta hai.
- Saal ki lambai do baar kaam aati hai: March aur baad ki dates se pehle ke dino mein, aur us number mein jisse divide karte ho.
- Gap kabhi 720 se zyada nahi hota.

> **Note:** Ek number kaafi nahi hai. Akela sine aadhi raat aur dopahar dono par 0 hai; cosine ke saath har minute ka apna point hai.

## Hal tak pahuncho

### Example 1: der se aaya student

Gate 23:40 par band hota hai, minute 1420. Student 00:15 par aata hai, minute 15. Farq 1405 hai. Doosri taraf se 1440 - 1405 = 35 minute hain, aur yahi gap hai.

**Kyun ye example?** Seedha farq lagbhag poora din kehta hai, par student bas thoda late hai.

### Brute force

Har entry ke liye mahino ki lambai jodo, aur ghadi par dono taraf chalo jab tak gate na mil jaaye. 15,000 entries par ye lagbhag ek crore steps ho sakte hain.

### Optimal

Har mahine se pehle ke dino ki table jodne ka kaam hata deti hai, aur leap year February ke baad ek din jodta hai. Chakkar ka jo hissa nikal chuka, guna 2π, wahi angle hai. Gap ke liye, do minute din ko do arcs mein kaatte hain. Ek farq hai, doosra 1440 minus farq, aur chhota wala jawab hai. Ye sab poore columns par ek saath chalta hai.

## Code likho

Input padho, `gate_features` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(n) hai aur extra space O(n) hai.

Aam galti: 1 January ko day 1 ginna. Tab har date ek din ghoom jaati hai, aur ye itna chhota hai ki dikhta nahi.

**Jo cheez phir se ghoom kar aati hai, uski jagah circle par hai, line par nahi.**
