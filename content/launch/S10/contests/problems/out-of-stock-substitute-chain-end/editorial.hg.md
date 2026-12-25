## Samasya

**Har product ke liye batao kaunsa product bheja jaata hai ya app kitne lambe loop me phasta hai.**

```text
Input             Output
8                 4 4 4 4 -3 -3 -3 -3
2 3 4 1 6 7 5 5
00010000
```

Product 4 stock me hai aur 1, 2, 3 ki walk rok deta hai. Products 5 se 7 ghoomte hain aur product 8 unme judta hai, to chaaron ka jawab -3 hai.

## Samasya samjho

- `s[i]` hi `i` ke baad check hota hai.
- Stock wala product walk ko turant khatam karta hai, chahe wo loop par ho.
- Loop ki length me wo products nahi aate jo sirf loop tak le jaate hain.

> **Note:** Har ek ka ek hi agla product ho to tasveer loops aur unse latakti tails ki hoti hai.

## Hal tak pahuncho

### Example 1: loop me jaati tail

Substitutes 2, 3, 4, 2 lo, stock me kuch nahi. 1 se walk 1, 2, 3, 4 aur phir 2 hai. Product 2 length 4 ke path me place 1 par tha, to loop me 3 products hain. Chaaron ko -3 milta hai.

**Kyun ye example?** Isse dikhta hai ki tail ko ginti se bahar rakhna hai.

### Brute force

Har product se alag chalo. 100000 products ki ek chain me karib 10^10 steps lagte hain.

### Optimal

Har product ka jawab aur current walk me uski jagah rakho. Tab tak chalo jab tak product stock me ho, jawab pehle se ho, ya isi path par ho. Stock wala product khud jawab hai. Jawab wala product apna jawab aage deta hai. Repeat par minus (path length - uski jagah). Yahi value path ke har product par likho. Har product ek hi baar path me aata hai, to time O(n) hai.

## Code likho

Input padho, `finalItem` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:out-of-stock-substitute-chain-run]]

Time complexity O(n) hai aur extra space O(n) hai.

Aam galti: loop ke liye poore path ki length lautana, jabki tail loop ka hissa nahi.

**Har path ek baar solve karo, aur us par sabko wahi jawab do.**
