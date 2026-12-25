## Samasya

**Saare kramon me gino ki kitni baar koi mareez pehle waalon sab se strictly zyada gambhir hota hai.**

```text
Input     Output
4         46
2 5 2 1
```

Severities 2, 5, 2, 1 ke 24 kram hain. 5 wala mareez jab bhi aata hai, naya maximum hota hai. 2 wale mareez ko 5 aur doosre 2 se pehle aana hoga, jo 8 kramon me hota hai.

## Samasya samjho

- `s[i]` mareez `i` ki severity hai.
- Barabar severity board nahi badalti.
- Barabar severity wale mareez phir bhi alag log hain.

> **Note:** Jawab kramon ki ginti hai, isliye use 1000000007 se modulo liya jaata hai.

## Hal tak pahuncho

### Example 1: do barabar mareez aur ek halka

4, 4, 1 lo. Halke mareez ko teeno me sabse pehle aana hai: 6/3 = 2 kram. Har 4 wale ko doosre 4 se pehle aana hai: 6/2 = 3 kram. Total 2 + 3 + 3 = 8.

**Kyun ye example?** Isse dikhta hai ki barabar wala mareez bhi muqable me ginaa jaata hai, chahe wo strictly zyada gambhir na ho.

### Brute force

Har kram banao aur board follow karo. 15 mareezon me hi ek trillion se zyada kram hain, aur yahan 100000 tak ho sakte hain.

### Optimal

Kram ke bajay har mareez ke liye gino. Mareez i tabhi board badalta hai jab wo severity kam se kam s[i] wale sab mareezon me pehla ho. Unki ginti g kaho, mareez i ko milakar. In g me se har ek ke pehle aane ka chance barabar hai, to sahi kram n!/g hain. Severity se sort karke ek pass me har g mil jaata hai. Prime modulo me divide karna inverse se guna karna hai, aur 1 se n ke inverse ek dusre se ban jaate hain.

## Code likho

Input padho, `totalRewrites` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:triage-board-rewrites-all-orde-run]]

Time complexity O(n log n) hai aur extra space O(n) hai.

Aam galti: severities repeat hone par sirf strictly zyada gambhir mareez ginna, ya sorted list ki position lena.

**Saare kramon par ginti aksar aasaan ho jaati hai jab use ek-ek item ke liye poocho.**
