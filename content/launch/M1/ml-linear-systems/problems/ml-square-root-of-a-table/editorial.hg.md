## Samasya

**Symmetric table ko ek lower table guna uske apne transpose mein todo, ya wo row batao jahan ye tootta hai.**

```text
Input   Output
2       root
2       2.000000 0.000000
4 2     1.000000 2.000000
2 5     1.500000 2.000000
10 13   stuck 1
2
1 2
2 1
1 1
```

Pehli table ka root hai, rows 2, 0 aur 1, 2. Doosri mein row 1 ke liye 1 - 4 = -3 bachta hai, aur kisi real number ka square ye nahi hota.

## Samasya samjho

- LU split wale L se `L` ka ek niyam alag hai: iska diagonal positive hai, 1 nahi.
- Atki hui row sirf apne tak ki rows par depend karti hai.
- `b` tabhi kaam aata hai jab root ho.

> **Note:** Yahi root seedhe random numbers ko saath chalne wale random numbers mein badalta hai; computer par aisa noise isi tarah banta hai.

## Hal tak pahuncho

### Example 1: do noisy microphones

S ki rows 9, 6 aur 6, 13 hain. Pehla number 3 hai, kyunki 3 · 3 = 9. Uske neeche 6 / 3 = 2 aata hai. Aakhri ke liye 13 - 4 = 9 bachta hai, isliye wo 3 hai. 13 ki jagah 3 hota to 3 - 4 = -1 bachta: row 1 par atak gaye.

**Kyun ye example?** Diagonal ka ek number badalne se achhi table namumkin ban jaati hai, jabki 3 khud positive hai.

### Brute force

Exact fractions mein table saaf karo aur solve alag se karo. Ye sahi hai, par fractions badhte jaate hain aur 200 rows ki table bahut der leti hai.

### Optimal

Column dar column chalo. `S` ke column k se pehle ke columns ka hissa ghatao. Upar bacha number diagonal ka square hai: bahut chhota ho to ruko. Warna column ko uske root se bhaag do. Phir L ke saath upar se aur uske transpose ke saath neeche se solve karo.

## Code likho

Input padho, `root_and_mix` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(n^3) hai aur extra space O(n^2) hai.

Aam galti: Sirf ye dekhna ki `S` ka diagonal positive hai. Faisla pehle ke columns ke baad bache number se hota hai, shuru wale se nahi.

**Root lene ki koshish karo: ant tak chal jaaye to table asli hai.**
