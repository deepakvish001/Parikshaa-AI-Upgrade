## Samasya

**Columns 0 se n me do lines ke beech ke integer points gino.**

```text
Input            Output
1                13
4 1 0 2 -1 3 1
```

Columns me 4, 2, 1, 2 aur 4 points hain, yaani 13; column 2 par taaron ka kram badalta hai.

## Samasya samjho

- Taar par wala bulb bhi jalta hai.
- Upar wala taar ek baar badal sakta hai.
- Heights negative ho sakti hain.

> **Note:** Jawab zyada se zyada karib 2·10^18 hai, to 64 bits me aata hai; JavaScript me `BigInt` chahiye.

## Hal tak pahuncho

### Example 1: dhalaan ke neeche seedha taar

x = 0 se 4 ke liye taar 1 ko 0 par seedha aur taar 2 ko x/2 lo. x/2 ke floors 0, 0, 1, 1, 2 hain, jod 4. Height 0 ke liye har column me ek bulb jodne par 9.

**Kyun ye example?** Jawab ek floor sum aur columns ki ginti ka jod hai.

### Brute force

Har column ke liye floor(upper) - ceil(lower) + 1 jodo. 10^6 columns wale 10^4 plans par ye 10^10 steps hain.

### Optimal

(af - dc)x + (bf - ec) ka sign batata hai kaunsa taar upar hai, aur wo zyada se zyada ek baar badalta hai, to do blocks tak bante hain. Block me upar wale taar aur negate kiye neeche wale taar ke floor sums aur block ki chaudai jodo. Floor sum pehle divisor ke poore multiples nikaalta hai. Jo bachta hai wo neechi line ke neeche ke points hain; unhe row-wise ginna slope aur divisor swap karke ek aur floor sum hai, to ye logarithmic time me khatam hota hai.

## Code likho

Input padho, `countBulbs` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:maths-bulbs-between-two-wires-run]]

Time complexity O(T log n) hai aur extra space O(1) hai.

Aam galti: negative division ko zero ki taraf round karna, ya ek hi taar ko hamesha upar maanna.

**Wahan baanto jahan kram badalta hai; phir har column ki ginti do floors hai.**
