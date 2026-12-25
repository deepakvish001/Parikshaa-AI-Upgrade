## Samasya

**Har n ke liye P, A, L ki wo strings gino jinme zyada se zyada ek A ho aur LLL na ho, modulo ek prime.**

```text
Input   Output
3       8 3 19
2 1 3
```

2 raaton me 9 strings hain aur sirf `AA` niyam todti hai, isliye 8. Baaki do jawab 3 aur 19 hain.

## Samasya samjho

- Zyada se zyada ek `A` matlab 0 ya 1, record me kahin bhi.
- `LL` chalta hai, `LLL` nahi.
- `P` aur `A` dono late dinon ka silsila tod dete hain.

> **Note:** Strings ki list banana bekaar hai, kyunki wo 3^n hoti hain. Un records ke group gino jo aage ek jaisa bartaav karte hain.

## Hal tak pahuncho

### Example 1: do raatein, phir teesri

1 khaali record se shuru karo. 1 raat ke baad states hain: `A` nahi aur aakhir me late nahi (record `P`) 1, `A` nahi aur ek late (`L`) 1, ek `A` (`A`) 1, total 3. 2 raaton ke baad 8 records hain, aur 3 raaton ke baad 19.

**Kyun ye example?** Isse dikhta hai ki record ka aage ka haal sirf do baaton par tikta hai, uske poore text par nahi.

### Brute force

n length ki saari strings banao aur dono niyam check karo. n = 100 par hi 3^100 strings ho jaati hain.

### Optimal

State do cheezon se banao: kitni `A` lag chuki (0 ya 1) aur aakhir me kitni late raatein (0, 1 ya 2). `P` late ko 0 karta hai aur `A` ki ginti wahi rakhta hai. `L` ek late jodta hai aur sirf 2 se kam par allowed hai. `A` tabhi allowed hai jab pehle `A` na ho, aur wo ek `A` aur late 0 par le jaata hai. Yaani 6 numbers ek length ke saare records batate hain. Inhe length 1 se sabse bade `n` tak ek baar bharo aur har length ka sum rakho.

## Code likho

Input padho, `countRecords` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:classic-hostel-roll-call-good-run]]

Time complexity O(N + q), N is the largest n hai aur extra space O(N) hai.

Aam galti: har sawaal ke liye shuru se dobara ginna. Jawab sahi hai, par 10^5 length ke 10^4 sawaal 10^9 steps lete hain.

**Strings nahi, states gino, aur ek hi table sab sawaalon me baanto.**
