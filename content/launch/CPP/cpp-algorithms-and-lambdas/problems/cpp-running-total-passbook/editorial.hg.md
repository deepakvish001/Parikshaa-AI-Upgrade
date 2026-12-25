## Samasya

**Entries se balances aur balances se wapas entries kaise banayein?**

```text
Input        Output
100          150 120 320
3            -20 0 420
50 -30 200
3
80 80 500
```

Pehla khaata 100 se shuru hai: 50 jodne par 150, 30 nikaalne par 120, 200 jodne par 320. Doosre khaate mein 80 minus 100 hai -20, phir 80 minus 80 hai 0, phir 500 minus 80 hai 420.

## Samasya samjho

- Dono khaate ek hi opening amount se shuru hote hain.
- Balances ko `long long` chahiye, chahe ek entry `int` mein aa jaati ho.
- Koi bhi list khaali ho sakti hai.

> **Note:** dono taraf pehla item khaas hai.

## Hal tak pahuncho

### Example 1: counter par teen din

40 se khaata kholo aur entries 5, -15, 8 likho. Opening ko pehli entry mein daalo: 45, -15, 8. Running sums 45, 30, 38 hain. Ab wapas chalo: padosiyon ke farq 45, -15, 8 hain, aur pehle se 40 ghatane par phir 5, -15, 8.

**Kyun ye example?** ek step doosre ko ulta karta hai, aur opening sirf pehle item ko chahiye.

### Brute force

Har din ke liye pehli entry se sab dobara jodo. 20000 entries par ye lagbhag bees crore additions hain, jabki kaam ek pass ka hai.

### Optimal

`partial_sum` range ka running total likhta hai. Wo total input ke value type mein rakhta hai, isliye `vector<int>` jodne par overflow hota hai, chahe output `long long` ka ho. Pehle entries ko `long long` vector mein copy karo aur pehle item mein opening jodo. `adjacent_difference` pehla item jaisa ka taisa likhta hai aur phir har item minus pichhla, isliye pehle result se opening ghatao. Item 0 chhoone se pehle khaali vector check karo.

## Code likho

Input padho, `balancesAfter` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(n + m) hai aur extra space O(n + m) hai.

Aam galti: `int` entries par seedha `partial_sum` chalana aur bada result expect karna.

**Jis type mein jodte ho wo utna hi zaroori hai jitna jawab rakhne wala type.**
