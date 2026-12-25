## Samasya

**Har trip jodi ke liye wo pehla minute nikaalo jab dono linemen ek pole par hon.**

```text
Input       Output
6 4         2
1 2 3 2 3   -1
1 4 4 1 1   1
1 4 4 1 0   -1
5 4 1 6 0
5 1 4 6 0
```

Pehli jodi me raaste poles ki wahi line hain, ulti taraf se, aur doosra ek minute der se chalta hai. Dono minute 2 par pole 3 par saath pahunchte hain.

## Samasya samjho

- `s` sirf doosre lineman ko der karata hai.
- Lineman chalne se pehle aur pahunchne ke baad grid par nahi hota.
- Sirf poore minute aur poles gine jaate hain, line ka beech nahi.

> **Note:** Do tree paths ya to kuch share nahi karte, ya poles ka ek path share karte hain.

## Hal tak pahuncho

### Example 1: ek chain jisme ek aadmi der se chalta hai

Chain 1-2-3-4-5 lo. Pehla 1 se 5 jaata hai, doosra minute 2 se 5 se 1 ki taraf. Minute 2 par wo 3 aur 5 par hain, minute 3 par 4 aur 4 par. To jawab 3 hai.

**Kyun ye example?** Der se gap ki parity badalti hai, aur wahi tay karti hai ki wo pole par milenge ya line par cross karenge.

### Brute force

Dono raaston ki list banao aur minute-minute milao. Lambi chain par ye 30000 jodiyon me se har ek ke liye 30000 steps hain.

### Optimal

`a`, `b`, `c` ke teen pairwise ancestors me sabse gehra wala route `a`-`b` ka `c` ke sabse paas wala pole hai. Yahi `c` aur `d` ke liye karne par common path ke dono end milte hain, agar raaste milte hain. Ends ko pehle aadmi ke order me rakho. Wo offset `i` par minute `p + i` par hota hai. Doosra usi taraf chale to pehle end par dono ke time barabar hone chahiye. Ulti taraf chale aur door wale end par minute `q` par pahunche, to `p + i = q + L - i`, jahan `L` lines ki ginti hai. Offset `i` poora number ho aur 0 se `L` tak.

## Code likho

Input padho, `meetMinutes` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:two-linemen-same-pole-minute-run]]

Time complexity O((n + q) log n) hai aur extra space O(n log n) hai.

Aam galti: aadhe minute ko maan lena, jab dono sirf line par cross karte hain.

**Pehle pata karo do log kahan mil sakte hain, phir poochho kab.**
