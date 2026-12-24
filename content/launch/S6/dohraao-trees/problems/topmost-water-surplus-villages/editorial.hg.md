## Samasya

**Sabse upar wale aatmanirbhar ilaake aur unme cover villages gino.**

```text
Input            Output
6                2 5
-9 2 -1 -3 4 1
1 1 2 2 3
```

Village 1 ka sum -6 hai, to wahan board nahi. Villages 2 aur 3 ke sum 3 aur 0 hain, to dono par board lagte hain aur unke neeche sab cover hota hai.

## Samasya samjho

- Village ke ilaake me uske neeche ki saari villages aati hain, kisi bhi depth par.
- Theek 0 ka sum bhi aatmanirbhar hai.
- Board ke neeche wali village cover hai chahe uska apna sum negative ho.

> **Note:** Sum 10 billion tak pahunch sakta hai, jo 32-bit integer me nahi aata.

## Hal tak pahuncho

### Example 1: chaar villages ki ek chain

Ek chain me balances -5, 2, -4, 3 lo. Neeche se sum 3, -1, 1 aur -4 hain. Village 1 par board nahi. Village 2 ka sum 1 hai, to ek hi board wahan lagta hai aur 3 villages cover hoti hain.

**Kyun ye example?** Village 4 akele bhi achhi hai, par wo village 2 ke neeche hai aur use board nahi milta.

### Brute force

Har village ke liye saari villages par chalo aur jinka raasta us se guzarta hai unhe jodo. 100000 villages ke liye ye bahut slow hai.

### Optimal

Children ke number bade hain, to n se 2 tak har sum parent me jodne se har ilaake ka sum mil jaata hai. Phir 1 se n tak chalo. Parent covered hai to village covered. Warna 0 ya zyada sum par board lagta hai aur village cover hoti hai.

## Code likho

Input padho, `surplusBoards` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:topmost-water-surplus-villages-run]]

Time complexity O(n) hai aur extra space O(n) hai.

Aam galti: har achhi village par board lagana, jisse board ek doosre ke andar aa jaate hain.

**Sum ke liye ek pass upar, aur chunne ke liye ek pass neeche.**
