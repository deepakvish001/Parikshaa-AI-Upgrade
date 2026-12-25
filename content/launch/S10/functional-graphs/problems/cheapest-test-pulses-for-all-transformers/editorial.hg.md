## Samasya

**Sabse kam kharche wale start transformer chuno taaki pulses se sab test ho jaayein.**

```text
Input         Output
6             3 12
2 3 2 3 6 5
5 1 1 4 7 3
```

Transformer 1 aur 4 me koi line nahi aati, to dono khareedne padte hain. Unke pulse 1 se 4 tak cover karte hain. 5 aur 6 ke loop me koi aur nahi aata, aur 6 usme sasta hai.

## Samasya samjho

- `to[i]` transformer `i` ka akela agla transformer hai, to pulse apna raasta nahi chunta.
- Kisi transformer par shuru pulse uske aage ka sab kuch test karta hai.
- Jawab ek jodi hai: pulses ki ginti aur total kharcha.

> **Note:** Saare kharche positive hain, isliye sabse saste chunaav me koi bekaar pulse nahi hota.

## Hal tak pahuncho

### Example 1: ek tail aur ek band loop

4 transformer lo jinke to = 2, 2, 4, 3 aur kharche 6, 1, 5, 2 hain. 1 me kuch nahi aata, to 1 ko 6 me khareedo, wo 1 aur 2 test karta hai. 3 aur 4 ek loop hain jisme andar aane ka raasta nahi. Usme sasta 4 hai, 2 me. Jawab 2 pulse, kharcha 8.

**Kyun ye example?** Isme dono cases hain: ek start majboori hai jabki padosi sasta hai, aur ek loop jisme tum chun sakte ho.

### Brute force

Starts ka har set try karo aur pulses chalao. 2^n sets hote hain, n = 40 par bhi namumkin.

### Optimal

Jis transformer me koi line nahi aati, wo sirf apne pulse se test ho sakta hai, to use khareedo. Har aise se chalo aur tested mark karo. Har bacha transformer kisi line se judta hai, aur wo line marked hisse se nahi aa sakti, kyunki walk aage hi jaata. To bache hue band loops hain jinme tail nahi. Har loop ko theek ek pulse chahiye, koi bhi member chalega, to sabse sasta lo.

## Code likho

Input padho, `cheapestPulses` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:cheapest-test-pulses-for-all-t-run]]

Time complexity O(n) hai aur extra space O(n) hai.

Aam galti: har loop ke liye pulse khareedna, chahe koi tail usme pehle se aati ho.

**Jahan har node se ek raasta ho, wahan sources majboori hain aur sirf band loops me chunaav hai.**
