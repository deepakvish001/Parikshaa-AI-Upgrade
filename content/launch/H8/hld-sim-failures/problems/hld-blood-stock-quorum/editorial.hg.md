## Samasya

**Copies ki jagah aur dono quorum aise chuno ki ledger taaza rahe, list ke har failure me zinda rahe, overload na ho, jaldi likhe aur budget me rahe.**

```text
Input
2
{"price": {"a": 30, "b": 20, "c": 25, "d": 40, "e": 45, "f": 60}, "ms": {"a": 3, "b": 8, "c": 9, "d": 15, "e": 20, "f": 30}, "failures": [["a"], ["b"], ["c"], ["d"], ["e"]], "reads": 900, "writes": 100, "copy_rps": 500, "limit_ms": 15, "budget": 165}
{"price": {"a": 30, "b": 20, "c": 25, "d": 40, "e": 45, "f": 60}, "ms": {"a": 3, "b": 8, "c": 9, "d": 15, "e": 20, "f": 30}, "failures": [["a"], ["b"], ["c"], ["d", "e"]], "reads": 900, "writes": 100, "copy_rps": 500, "limit_ms": 15, "budget": 165}

Output
{"a": 1, "b": 1, "c": 1, "d": 1, "e": 1, "f": 0, "write": 4, "read": 2}
fresh:ok live:ok load:ok write_ms:ok cost:ok
null
no design
```

Paanch sites me paanch copies, write quorum 4 aur read quorum 2. Koi bhi ek site ja sakti hai: 4 copies bachti hain, dono ke liye kaafi.

## Samasya samjho

- Failure apni sites ki saari copies le jaata hai, isliye ek site me doosri copy bachne se zyada load me madad karti hai.
- Writes har copy ko jaate hain. Copies badhane se wo halke nahi hote.
- Bada write quorum ek dheemi copy ka intezaar karta hai.

> **Note:** Teen copies bhi bach jaatin, par har ek ko har second 460 ki jagah 700 requests miltin.

## Hal tak pahuncho

### Example 1: majority ya kuch aur

5 copies lo, har second 1000 reads aur 50 writes. Quorum 3 aur 3 ho to ek copy ko 600 + 50 = 650 milte hain. Write 4 aur read 2 ho to 400 + 50 = 450. Dono taaza hain, kyunki 3 + 3 aur 4 + 2 dono 5 se upar hain.

**Kyun ye example?** Reads kam copies ko chhooein to wahi copies kaafi zyada utha leti hain. Badle me write ko 4th copy ka intezaar karna padta hai.

### Brute force

Har spread ke saath quorum ka har joda: 729 spreads aur 144 tak jode, har ek simulate karke.

### Optimal

729 spreads me se guzro aur jo budget se mehenge hain unhe chhod do. List ki sabse buri entry batati hai kitni copies bachti hain, aur koi quorum usse bada nahi ho sakta. Write quorum majority se shuru karo aur bachi hui copies tak badhao. Read quorum tab copies + 1 - write hai, kyunki usse bada sirf load badhata hai. Jis sabse saste spread me aisa joda mil jaaye wahi jawab hai.

## Code likho

Input padho, `plan` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(729 · copies) per case hai aur extra space O(1) hai.

Aam galti: Failures ki list ko sirf sites ki ginti samajhna. Ek hi bijli line wali do sites saath band hoti hain, aur tab teen copies aur do ki majority wala ledger ruk jaata hai.

**Sabse bura failure dono quorum ki hadd tay karta hai, aur unke beech tum load aur intezaar ka sauda karte ho.**
