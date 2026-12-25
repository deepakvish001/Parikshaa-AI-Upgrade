## Samasya

**Label ko check ki hui positions ke saath wahin kaise badlein?**

```text
Input          Output
pune           punecity
agra           gra
4              arg
add A 4 city   no
drop B 0
flip B
drop A 20
```

`pune` ki length 4 hai, isliye `add A 4 city` ant mein jodta hai. `drop B 0` `agra` ko `gra` karta hai, `flip B` `arg` deta hai, aur `A` mein position 20 nahi hai.

## Samasya samjho

- Daalne ki `length + 1` jagah hain par hatane ko sirf `length` letters.
- Har label apna text khud rakhta hai.

> **Note:** `flip` ke baad positions naye sire se gine jaate hain.

## Hal tak pahuncho

### Example 1: label khaali hokar phir bharta hai

`ok` se shuru karo. `drop 1` se `o` bachta hai. `drop 0` se kuch nahi bachta, jo `-` print hota hai. Phir `drop 0` refuse hota hai. `add 0 top` use `top` se bharta hai. `flip` `pot` deta hai, aur `add 3 s` `pots`.

**Kyun ye example?** ye walk khaali label ko chhoota hai, jahan `drop` ke liye koi position valid nahi par `add` ke liye `0` valid hai.

### Brute force

`String` badal nahi sakta, isliye har baar naya banao: `substring` se `pos` se pehle ka hissa, piece aur baad ka hissa jodo. Chalta hai par bahut copy hoti hai aur galti aasaan hai.

### Optimal

Ek `StringBuilder` ko `private final` field mein rakho. `add` mein `0 ≤ pos ≤ length` maano aur `insert` call karo. `drop` mein `0 ≤ pos < length` maano aur `deleteCharAt` call karo. `flip` bas `reverse` hai. `toString` text ki copy deta hai, isliye bahar se koi label nahi badal sakta.

## Code likho

Ek `Label` banao, input ke operations kram se us par chalao, aur har jawab print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(q * L) hai aur extra space O(L) hai.

Aam galti: daalne aur hatane par ek hi range test lagana, jisse ya to append refuse hota hai ya `deleteCharAt` crash karta hai.

**Delete karne wale letters se ek zyada jagah insert ke liye hoti hai.**
