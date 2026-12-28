## Samasya

**Kai points ke liye nikalo ki inputs hilne par outputs kaise jawab dete hain, aur outputs ka ek mix har input par kaise jawab deta hai.**

```text
Input         Output
1             0.500000000
1 2 2 1       10.000000000 8.000000000
1.00 2.00
3.00 0.00
-5.00 -3.00
2.00 1.00
1.00 2.00
1.00 -1.00
4.00
```

Dono hidden numbers 0 par hain, jahan curve ka slope 1/2 hai, isliye har safar beech mein aadha ho jaata hai.

## Samasya samjho

- Push aur pull wahi slopes use karte hain, usi point par liye hue.
- `b` kisi product mein nahi hai, par wahi tay karta hai ki slopes kahan liye jaayein.
- Pull ki shape input wali hai, push ki shape output wali.

> **Note:** Ek pull se ek number ka slope saare `d` inputs ke liye ek saath mil jaata hai. Isliye training peeche ki taraf chalti hai: loss ek number hai aur inputs bahut saare.

## Hal tak pahuncho

### Example 1: akele numbers ki chain

W1 = 3, slope 0.5, W2 = 4 lo, to J 6 hai. Push 2 pehle 6 banta hai, phir 3, phir 12. Pull 5 pehle 20 banta hai, phir 10, phir 30. Check: 5·12 = 60 = 2·30.

**Kyun ye example?** Har layer mein ek number ho to dikhta hai ki dono safar unhi teen factors se multiply hote hain, ulte order mein.

### Brute force

J poora likho, har point ke liye `m` times `d` entries, aur multiply karo. Dono taraf 14000 ho to ye memory mein nahi aata.

### Optimal

J hai `W2`, slopes ka diagonal matrix, aur `W1`, aapas mein multiply kiye hue. Vector ki taraf se multiply karo to har kadam ek vector hai. Slope $1 / (1 + e^{-a})$ hai; negative a ke liye $e^a / (1 + e^a)$ lo, taaki `exp` ko sirf 0 tak ke numbers milein.

## Code likho

Input padho, `push_and_pull` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(n h (d + m)) hai aur extra space O(n (d + h + m)) hai.

Aam galti: Slope ko $\phi(a)$ par lena, yaani curve ke baad wale number par. Slope us number ka hai jo andar jaata hai, a ka.

**Jab sirf table times vector chahiye, to table kabhi mat banao.**
