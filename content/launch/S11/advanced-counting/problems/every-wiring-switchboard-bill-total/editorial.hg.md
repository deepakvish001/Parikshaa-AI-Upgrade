## Samasya

**Saare wiring plans ke switchboard bills ka jod modulo 1000000007 nikalo.**

```text
Input     Output
5         1080
1 2 4 8
```

5 stations par 125 plans hain. Station 1 par 1, 2, 3 aur 4 cables 64, 48, 12 aur 1 plans me hote hain. Uska hissa 64 x 1 + 48 x 2 + 12 x 4 + 1 x 8 = 216 hai, aur 5 stations se 1080 banta hai.

## Samasya samjho

- Wiring plan `n` labelled stations par ek tree hai.
- `price[d]` har us station ke liye ek baar lagta hai jis par `d` cables hain.
- Plans `n^(n-2)` hain, unki list banana naamumkin hai.

> **Note:** Koi station akela nahi hota: har station par kam se kam 1 aur zyada se zyada n-1 cables hain.

## Hal tak pahuncho

### Example 1: chaar stations

4 stations lo, prices 1, 10, 100. Har plan 1 se 4 tak ke 2 numbers ki list hai, to 16 plans hain. Station 1 9 lists me 0 baar, 6 me ek baar aur 1 me do baar aata hai. Uska hissa 9 + 60 + 100 = 169 hai, aur jawab 4 x 169 = 676.

**Kyun ye example?** Teeno prices use hote hain, aur 9, 6, 1 wali ginti haath se check ho jaati hai.

### Brute force

n-1 cables ka har set banao aur connected wale rakho. 12 stations par hi karib 61 billion plans hain, to ye sirf bahut chhote n par chalta hai.

### Optimal

Plans mat gino, ek station ka hissa gino. Har plan `n - 2` station numbers ki theek ek list se match karta hai, aur `d` cables wala station us me `d - 1` baar aata hai. To `n - 2` jagahon me se `d - 1` jagah station 1 ke liye chuno aur baaki jagah doosre `n - 1` stations se bharo. Har `d` ke liye `price[d]` guna ye ginti jodo, phir `n` se guna karo. d ko bade se chhote chalane par power aur binomial ek ek step me ban jaate hain.

## Code likho

Input padho, `totalBill` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:every-wiring-switchboard-bill-run]]

Time complexity O(n log n) hai aur extra space O(n) hai.

Aam galti: modulo liye hue binomial ko seedha divide karna. Division ke liye modular inverse chahiye.

**Labelled tree me degree bas itni hai ki number list me kitni baar aaya.**
