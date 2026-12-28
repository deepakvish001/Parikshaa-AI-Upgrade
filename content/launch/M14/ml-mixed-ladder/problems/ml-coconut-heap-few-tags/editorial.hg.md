## Samasya

**Jis dher mein kam nariyalon ki kind pata hai, usme do bells aur unka share diye gaye rounds tak fit karo, aur dher ka score nikalo.**

```text
Input                      Output
1                          0.500000 2.600000 2.240000 7.400000 2.240000 -11.883471
5 1 0.50
1.00 3.00 5.00 7.00 9.00
0 0 -1 1 1
```

Bina tag wala 5 har kind mein aadha gina jaata hai, isliye dono means uski taraf khisakte hain, 2 aur 8 se 2.6 aur 7.4 tak.

## Samasya samjho

- Shuruaat sirf tag walon se hoti hai; har round saare nariyal leta hai.
- Tag par kabhi shak nahi hota: wo apni kind mein 1 aur doosri mein 0 gina jaata hai.
- Score aakhri numbers se banta hai, aakhri round ke baad.

> **Note:** Floor na ho to ek bell ek hi nariyal par simat sakti hai, aur score bina ant ke badhta jaata.

## Hal tak pahuncho

### Example 1: kind 1 ke paas ek bina tag wala nariyal

Tags: 0 weight 10 par, 1 weight 14 par. Bina tag: 13. Floor 1 hai, isliye dono variances 1 hain aur share 0.5. Logs ka farq (9 - 1) / 2 = 4 hai, aur kind 1 ka chance 1 / (1 + exp(-4)) = 0.982. Naya share 1.982 / 3 = 0.661 hai, aur kind 1 ka mean (14 + 0.982 · 13) / 1.982 = 13.505.

**Kyun ye example?** Ek hi soft nariyal se share, mean aur tags teeno ka kaam ek saath dikh jaata hai.

### Brute force

Har round saade loops se karo. 20,000 nariyal aur 100 rounds par ye lakhon logs aur exponentials ek ek karke hain, arrays se kai guna dheeme.

### Optimal

Do rows wali table rakho: har nariyal har kind ka kitna hai. Tag wale columns fixed hain. Baaki ke liye dono kinds ka share guna bell ka log lo aur `exp` se pehle unke sum ka log ghatao. Phir ginti, means aur variances us table par weighted sums hain.

## Code likho

Input padho, `fit_two_kinds` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(rounds · n) hai aur extra space O(n) hai.

Aam galti: Pehle bell ki values nikalna. Dono se door wala nariyal 0 aur 0 deta hai, unka ratio number hi nahi hai, aur paanchon numbers kharab ho jaate hain.

**Pakke poore gine jaate hain, shak wale hisson mein, aur hisse logs mein nikalte hain.**
