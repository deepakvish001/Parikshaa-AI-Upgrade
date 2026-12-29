## Samasya

**Column ke kind ki madad se har cell ke liye tay karo ki wo kami hai ya fact.**

```text
Input
2
{"kinds": {"name": "text", "doctor": "text", "stock": "count", "mrp": "amount"}, "row": {"name": " Meena Joshi ", "doctor": "NA", "stock": 12, "mrp": 0}}
{"kinds": {"street": "text", "strips": "count", "bill": "amount"}, "row": {"street": "-", "strips": "Nil", "bill": "45.50"}}

Output
{"doctor": null, "mrp": null, "name": "Meena Joshi", "stock": 12}
{"bill": "45.50", "street": null, "strips": 0}
```

`NA`, daam `0` aur dash kamiyaan hain. `Nil` strips ek ginti hai, number `0`.

## Samasya samjho

- Kuch nishaan har jagah kami hain: khaali text, dash, `NA`, `null`.
- `nil` aur `none` ke teen nateeje hain, jinme ek patient ka apna jawab hai.
- Zero sirf `amount` column mein kami hai.

> **Note:** Pehle din hi customer se har column ka kind poocho. List chhoti hoti hai, aur kahani jaise phone nahi aate.

## Hal tak pahuncho

### Example 1: ek panna jahan har column mein `nil` likha hai

Doctor `nil` ka `None` banta hai, stock `nil` ka `0`, bill `nil` ka `None`, aur allergy `nil` ka `none`.

**Kyun ye example?** Ek word teen nateeje deta hai, isliye missing nishaanon ki koi ek list poori file ke liye sahi nahi ho sakti.

### Brute force

Kind aur nishaan ke har jode ki ek entry wali table banao, aur har cell usme dekho. Lambi hai, par pharmacist use padh kar theek kar sakta hai.

### Optimal

`kinds` par chalo. Text ke spaces hatao aur milane ke liye ek chhoti copy rakho. Pehle wo nishaan dekho jo har jagah kami hain, phir kind ke hisaab se `nil` aur `none`, phir amount mein zero. Jo bacha wo asli value hai.

## Code likho

Input padho, `clean_row` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(c) per row hai aur extra space O(c) hai.

Aam galti: `value or None` likhna. Chhota hai, par har gine hue zero ko "kisi ne gina nahi" bana deta hai.

**Missing hona value ki apne column ke andar ki baat hai, akeli value ki nahi.**
