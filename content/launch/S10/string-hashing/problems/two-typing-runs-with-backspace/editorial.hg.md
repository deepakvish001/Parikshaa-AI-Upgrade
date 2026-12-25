## Samasya

**Key log ke do hisson ke liye batao ki unke texts ki common shuruaat kitni lambi hai.**

```text
Input     Output
7 3       2
cart--t   1
1 3 1 7   0
3 7 7 7
5 7 1 2
```

Sample 1 ki pehli query `car` aur `cat` ko milaati hai, to jawab 2 hai.

## Samasya samjho

- Run khaali text se shuru hota hai, chahe pehle kuch bhi type hua ho.
- Khaali text par backspace kuch nahi karta.
- Sirf wo letters ginte hain jo key `r` tak bache rehte hain.

> **Note:** Poora log ek screen par ek baar type karo. Run bhi waise hi chalta hai, bas wo un letters ko nahi chhoota jo uske sabse neeche wale point ke neeche the.

## Hal tak pahuncho

### Example 1: aisa run jo apni shuruaat se neeche chala jaata hai

Keys `pq-rs` aur run `(3, 5)` lo. Key 3 se pehle screen ki height 2 hai, uske baad 1, phir 2, phir 3. Sabse kam 1 hai, to run me height 1 ke upar ke letters bachte hain: `rs`.

**Kyun ye example?** Run se pehle wali height 2 lene par letter `r` kho jaata.

### Brute force

Har query ke liye dono runs ki keys dabao. Ek query me 2 · 10^5 tak presses, kul milakar lagbhag 6 billion.

### Optimal

`m` time `l - 1` se time `r` ke beech screen ki sabse kam height hai; sparse table ise turant deti hai. Run ka text time `r` ki screen ka `m` se upar wala hissa hai. Har screen state ka prefix hash rakho. Time `r` ki screen ke neeche height `d` wali state, `r` tak height `d` ki aakhri state hai, jo us height ke times ki list me binary search se milti hai. To run ke kisi bhi tukde ka hash mil jaata hai, aur common length binary search ho sakti hai.

## Code likho

Input padho, `commonStarts` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:two-typing-runs-with-backspace-run]]

Time complexity O(n log n + q log² n) hai aur extra space O(n log n) hai.

Aam galti: height `d` ki pehli state le lena. Baad ka backspace aur naya letter use badal deta hai.

**Stack ka har version neeche ka hissa purane versions ke saath baantta hai, isliye har version ka ek hash kaafi hai.**
