## Samasya

**Sabse saste dowels chuno taaki har dowel ki lakdi pata chale.**

```text
Input   Output
3 2     1 2
5 9 2
110
011
```

Do checks dowel 1, 2 aur dowel 2, 3 ki parity dete hain. Ek dekha hua dowel apne padosi tay kar deta hai, to price 2 wala sabse sasta kaafi hai.

## Samasya samjho

- Check 0 aur 1 ki ek row hai; checks ko milana XOR hai, kyunki sirf odd ya even matter karta hai.
- Dowel `i` kaatne se wo row judti hai jisme sirf `i` par 1 hai.
- Har dowel tab pata hai jab rows ki rank `n` ho.

> **Note:** Checks ke asli results se ye kabhi nahi badalta ki kaunsi rows independent hain.

## Hal tak pahuncho

### Example 1: teen checks ka ring

Checks dowel 1,2 phir 2,3 phir 1,3 hain aur prices 8, 6, 5. Teesra check pehle do ka XOR hai, to rank 2 hai aur ek cut abhi bhi chahiye. Dowel 3 ko 5 me kaato.

**Kyun ye example?** Ordinary jod se teeno checks independent lagte hain. Odd ya even ke saath nahi hain.

### Brute force

Dowels ke saare `2^n` sets try karke har ek ki rank dekho. 800 dowels par namumkin.

### Optimal

Checks ka XOR basis banao. Kam padne wali rows `n - rank` hain. Kaunse dowel gap bharein, ye basis poora karne ka sawaal hai, aur uske liye greedy exact hai: dowels saste se mehenge do aur tab rakho jab uski row zero tak reduce na ho. Har row ek bit set hai, to ek reduction karib `n · n / 64` steps leta hai.

## Code likho

Input padho, `cheapestInspection` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:cheapest-dowels-to-inspect-run]]

Time complexity O((n + m) · n · n / 64) hai aur extra space O(n^2 / 64) hai.

Aam galti: diye gaye column order me elimination karke bina pivot wale columns kaatna. Wo columns order par depend karte hain, price par nahi.

**Kam se kam kharch me basis poora karna ho to saste vectors pehle try karo.**
