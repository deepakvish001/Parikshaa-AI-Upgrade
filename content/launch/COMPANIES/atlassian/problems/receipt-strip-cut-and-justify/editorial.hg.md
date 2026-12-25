## Samasya

**Printer ke niyam se words ko kaat kar aur pad karke `w` chaudai ki lines me lagao.**

```text
Input                      Output
4 10                       milk.refr-
milk refrigerator is off   igerator..
                           is.off....
```

`milk` ke baad paanch jagah khali hain, to `refr-` line bhar deta hai. Phir `igerator` ek line leta hai, aur `is` aur `off` aakhri line me saath hain.

## Samasya samjho

- Har output line me theek `w` characters hote hain.
- Piece ya to poora word hai, ya kate word ka bacha hissa, ya hyphen wala kata hissa.
- Aakhri line kabhi spread nahi hoti.

> **Note:** Cut hamesha line ko poora bhar deta hai, aur kam se kam do letters bachte hain.

## Hal tak pahuncho

### Example 1: ek lambe word wala chhota note

Width 7 aur words `go`, `market` lo. Pehli line me `go`, phir 4 jagah khali, to `mar-` aata hai. Doosri line `ket....` hai.

**Kyun ye example?** Isme wo word hai jo nayi line me aa jata, phir bhi kata jata hai.

### Brute force

Har line ko string ki tarah dobara banao aur extra dots ek ek karke daalo. Ye sahi hai, bas fizool; bacha poora text baar baar khiskana bahut slow hoga.

### Optimal

Khuli line ko pieces ki list aur used width ke saath rakho. Current word ke liye start position rakho, taaki bacha hissa baar baar copy na ho. Ya to wo aa jata hai, ya `f` kam se kam 3 ho to `f - 1` letters kaato, ya line band karo. Band karte waqt extra dots ko gaps se bhaag do; pehle remainder gaps ko ek zyada milta hai.

## Code likho

Input padho, `printStrip` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:receipt-strip-cut-and-justify-run]]

Time complexity O(total letters + lines · w) hai aur extra space O(total letters) hai.

Aam galti: Sirf poori strip se lambe words kaatna. Niyam teen jagah khali hote hi kaatta hai.

**Pehle tay karo line me kya jayega, aur format sirf line band hone par karo.**
