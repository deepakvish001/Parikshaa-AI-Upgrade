## Samasya

**Har light maankar wo sabse pehla minute batao jab tug junction n par ho sakta hai.**

```text
Input     Output
4 3       5
0 0 3 0
0 0 0 0
1 2
2 3
3 4
```

Junction 3 ki light tug ko ek baar aage peeche karwati hai, to wo minute 3 nahi balki minute 5 par pahunchta hai.

## Samasya samjho

- Red junction par us minute nahi reh sakte.
- Khada rehna sirf bay par allowed hai.
- Same junction par dobara aana kaam ka ho sakta hai.

> **Note:** Saari lights har 60 minute me saath dohrati hain, jo 2, 3, 4, 5 aur 6 se divide hone wala sabse chhota number hai.

## Hal tak pahuncho

### Example 1: start ke paas ek light

Junctions 1 aur 2 jude hain, junction 2 par p = 3 aur junction 1 par bay hai. Junction 2 par minute 1 theek hai, kyunki 1 % 3 barabar 1 hai. To jawab 1 hai. p = 2 ho to minute 1 red hai, tug junction 1 par ek minute rukta hai aur minute 2 par pahunchta hai.

**Kyun ye example?** Isse dikhta hai ki bay pahunchne ka minute kaise badalta hai.

### Brute force

Har minute ke liye junctions ka set rakho. 600000 tak minutes aur 20000 taxiways par ye bahut slow hai.

### Optimal

Junction par do visits same hain agar minute ka remainder modulo 60 same ho, kyunki har light tab same dikhti hai. To at most 60 guna n states par search karo. Har drive, ya bay par wait, ek minute aage le jaata hai, to breadth-first search states ko time ke kram me dekhta hai. Move tab allowed hai jab agla junction agle minute par red na ho. Junction n pehli baar aaye wahi jawab. Search khatam ho jaaye to jawab -1.

## Code likho

Input padho, `earliestMinute` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:tug-that-cannot-stop-at-red-li-run]]

Time complexity O(60 · (n + m)) hai aur extra space O(60 · n) hai.

Aam galti: junction ko ek baar visited maan kar hamesha ke liye chhod dena.

**Jab rules time me dohrate hain, to state me time modulo period jodo.**
