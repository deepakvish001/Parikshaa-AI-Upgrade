## Samasya

**Label ko list ke words me kaatne ke saare tarike batao.**

```text
Input       Output
bookshelf   2
4           book shelf
book        books helf
shelf
books
helf
```

`bookshelf` `book` aur `shelf` hai, ya `books` aur `helf`. Sirf list ke words wala koi aur cut nahi hai.

## Samasya samjho

- Tukde poora label, order me, cover karte hain.
- Ek word repeat ho sakta hai.
- Sentences dictionary order me hain, space sabse pehle.

> **Note:** Answer zyada se zyada 4000 sentences hai, par adhoore cuts ki ginti bahut badi ho sakti hai.

## Hal tak pahuncho

### Example 1: ek bekaar branch

`sunday` lo aur words `sun`, `sund`, `day`. `sund` ke baad `ay` bachta hai, jisse koi word shuru nahi hota, to sirf `sun day` bachta hai.

**Kyun ye example?** Isse aisi branch dikhti hai jo pehle theek lagti hai par kahin nahi pahunchti.

### Brute force

Aage har word try karo aur recurse karo. `aaaa...ab` aur words `a`, `aa` me ye 10^12 se zyada cuts dekhta hai aur kuch print nahi karta.

### Optimal

Aakhir se chalo. Position achhi hai agar wahan se shuru koi word kisi achhi position par khatam ho, aur end khud achha hai. Phir position 0 se backtrack karo aur sirf achhi positions par jaao, to har branch ek sentence par khatam hoti hai. Chhote word pehle try karne se dictionary order bhi mil jaata hai, kyunki space har letter se chhota hai.

## Code likho

Input padho, `allSentences` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:classic-split-library-label-se-run]]

Time complexity O(n · L + answers · n), L is the longest word hai aur extra space O(answers · n) hai.

Aam galti: position ko visited mark karke dobara kabhi na jaana. Doosre raaste se wahan pahunchne wale sentences kho jaate hain.

**Yaad rakho kaun si jagah se poora ho sakta hai, aur sirf wahin search karo.**
