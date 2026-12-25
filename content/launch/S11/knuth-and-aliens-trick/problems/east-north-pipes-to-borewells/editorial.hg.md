## Samasya

**Pump (0, 0) se saare tanks ko sirf east aur north pipes se sabse kam length me jodo.**

```text
Input   Output
4       20
1 8
2 5
4 4
8 1
```

Pipes pump se pehla hissa saanjha karte hain. Uske baad batte hain, aur har saanjhe tukde ka paisa ek baar lagta hai. Sabse kam total 20 hai.

## Samasya samjho

- List dhalaan ke kram me hai: `x` badhta hai aur `y` ghatta hai.
- Pipe kahin bhi bat sakta hai, sirf tank par nahi.
- Ek tank ho to jawab `x + y` hai.

> **Note:** Pipes sirf east ya north jaate hain, isliye branch point uske har tank ke south-west me hona chahiye.

## Hal tak pahuncho

### Example 1: do tanks aur saanjhi shuruaat

Tanks (3, 9) aur (7, 4) lo. Saanjha point (3, 4) hai, pump se 7 units. Phir 5 north aur 4 east. Total 16, jabki do alag pipes me 23.

**Kyun ye example?** Isse dikhta hai ki split point kahan hai aur saanjha karne se bachat kyun hoti hai.

### Brute force

Har tank block ko har jagah se todo. 1500 tanks par ye karib 560 million steps hain, yahan bahut slow.

### Optimal

Aise pipes ka tree padosi tanks ke block ko left block aur right block me todta hai. Block i..j, (x[i], y[j]) se shuru hota hai. Wahan se right block tak `x[k+1] - x[i]` aur left block tak `y[k] - y[j]` lagta hai. Isse interval table banti hai. In costs me i..j ka best split, i..j-1 aur i+1..j ke best splits ke beech rehta hai, to poori table O(n^2) me banti hai. Aakhir me pump wale pipe ke liye `x[1] + y[n]` jodo.

## Code likho

Input padho, `leastPipe` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:east-north-pipes-to-borewells-run]]

Time complexity O(n^2) hai aur extra space O(n^2) hai.

Aam galti: sabse paas wali jodi pehle jodna. Abhi ka sasta jod baad me lambe pipe karwa sakta hai.

**Points ki seedhi geometry tree ko interval table bana deti hai.**
