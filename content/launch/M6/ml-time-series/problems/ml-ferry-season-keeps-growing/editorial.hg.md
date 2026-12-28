## Samasya

**Har route ke liye level, trend aur season factors rakho, mahine dar mahine badlo, aur agle mahinon ka andaza lagao.**

```text
Input            Output
1                29.1294643 93.3214286 40.5133929 8.1250000
1 4 2 3
0.50 0.50 0.50
10 30 20 60
```

Aakhri mahine ke baad level 43.75 aur trend 10.625 hai. Agla mahina jagah 0 ka hai, isliye andaza 54.375 guna 0.535714 hai, lagbhag 29.13.

## Samasya samjho

- Factor 1.4 ka matlab hai level se 40 percent upar, level chahe jitna uncha ho.
- `miss` sirf wo andaze leta hai jo mahina dekhne se pehle lage, isliye ye imaandaar score hai.
- Har route ek row hai aur doosron se kabhi nahi milta.

> **Note:** Shuruaat ka niyam maayne rakhta hai. Doosri kitaabein level ya trend alag tarah se shuru karti hain aur unke numbers alag aate hain.

## Hal tak pahuncho

### Example 1: do mahine ke season wala chhota ghat

Counts 8, 12, 12, 20 aur teeno speed 0.5. Shuruaat level 10, trend (16 - 10) / 2 = 3, factors 0.8 aur 1.2. Mahina 2 ka andaza 13 guna 0.8 = 10.4 hai. Naya level 0.5 guna 12 / 0.8 plus 0.5 guna 13 = 14 hai. Trend 0.5 guna 4 plus 0.5 guna 3 = 3.5 ho jaata hai.

**Kyun ye example?** 10 se 14 ke kadam ke liye purana level chahiye, jo abhi tak bacha hona chahiye.

### Brute force

Ek ke baad ek route karo aur har purana level, trend aur factor rakho. Ye sahi hai, par 2,000 routes ka matlab 2,000 alag dheeme loops.

### Optimal

Mahine ek chain hain, isliye unhe loop chahiye. Routes ek doosre ko nahi chhoote, isliye ek array operation sabka kaam karta hai. Level aur trend mein har route ki ek entry hai; factors routes aur jagahon ki table hai, jiska ek column har mahina padhta aur badalta hai. Ant mein saare steps ki jagah ke numbers se columns uthao.

## Code likho

Input padho, `season_ahead` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(routes · (n + steps)) hai aur extra space O(routes · (m + steps)) hai.

Aam galti: Trend badalne se pehle naya level purane ke upar likh dena. Phir trend 0 ke kadam se seekhta hai aur mit jaata hai.

**Loop samay par chalao, routes par nahi.**
