## Samasya

**Har bill ke do words ko numbers mein badlo: payment mode ke liye switches ki ek row aur basket size ke liye ek jagah.**

```text
Input                     Output
1                         1 0 0 2
5 4 3                     0 0 0 0
upi cash card upi cash    0 0 1 1
card wallet upi cash      0 1 0 -1
small medium large
large small medium huge
```

Pichhle saal teen modes the, isliye teen switches hain. Card aur large wala bill pehla switch jalata hai, aur large kram mein teesra hai, jagah 2.

## Samasya samjho

- Kitne switches honge, ye sirf purane bills tay karte hain.
- Ek row mein zyada se zyada ek switch jalta hai.
- Sizes ka kram diya hua hai; in words ke dictionary order ka koi matlab nahi hai.

> **Note:** Agar modes ko card 0, cash 1, upi 2 number dete, to model samajh sakta tha ki cash, card aur upi ke beech mein hai. Switches aisi koi baat nahi kehte.

## Hal tak pahuncho

### Example 1: chai ki dukaan

Purane modes: upi, cash, upi. Columns cash aur upi hain. Kram half, full hai. upi aur full wala naya bill 0 1 1 deta hai. card aur half wala naya bill 0 0 0 deta hai: koi switch nahi jala, aur half ki jagah 0 hai.

**Kyun ye example?** Doosra bill dikhata hai ki zeros ki row bhi sahi jawab ho sakti hai.

### Brute force

Modes ki list rakho, use sort karo, aur loops mein word by word compare karo. 6,000 bills, 20 modes aur 12 sizes par ye lagbhag 192,000 comparisons hain.

### Optimal

Purane bills se alag modes sorted lo. Naye modes ko column ki tarah khada karo aur jaane hue modes ki row se compare karo. Result true aur false ki poori table hai, har bill ki ek row, aur 0 aur 1 ban kar wahi switches hai. Sizes `order` ke saath isi tarah chalte hain; jagah wo hai jahan row true hai. Jis row mein kuch true nahi, uska dhyan rakho aur wahan -1 likho.

## Code likho

Input padho, `switch_rows` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(m log m + n · (k + r)) for k different modes hai aur extra space O(n · (k + r)) hai.

Aam galti: Columns naye bills se banana. Model ne seekha tha ki column 2 ka matlab upi hai, aur kal uska matlab wallet ho sakta hai.

**Purani rows columns tay karti hain, nayi rows unhe sirf bharti hain.**
