## Samasya

**Aisi CSV file padho jiske cells mein commas, quotes aur line ke ant ho sakte hain, aur batao ki har record file ki kaunsi line par shuru hota hai.**

```text
Input
1
{"text": "no,note,state\n41,\"ice late, milk warm\",open\n42,\"she said \"\"sour\"\"\",closed\n"}

Output
{"open_line": null, "records": [[1, ["no", "note", "state"]], [2, ["41", "ice late, milk warm", "open"]], [3, ["42", "she said \"sour\"", "closed"]]]}
```

Line 2 mein quotes ke andar comma hai, isliye note ek hi cell rehta hai. Line 3 mein `""` ki jodi do baar hai, aur har ek ek `"` banti hai. Saare cells band hain, isliye `open_line` `None` hai.

## Samasya samjho

- Number file ki line ka hai, record ka number nahi.
- Quote cell ko tabhi kholta hai jab wo uska pehla character ho.
- File ke ant par khula cell matlab koi quote bhool gaya, aur baad ke saare records uske andar hain.

> **Note:** Python ka `csv` module bhi ye niyam jaanta hai. Use text `io.StringIO(text, newline="")` se do. `strict=True` ke saath wo khule cell par error deta hai, par ye nahi batata ki quote kaunsi line par hai.

## Hal tak pahuncho

### Example 1: ek lambe note wala register

Lines hain `5,"a`, `b",x` aur `6,"c`. Record line 1 par shuru hota hai, uska note line 2 tak jaata hai, aur wahin khatam hota hai. Agla record line 3 par shuru hota hai. Uska quote kabhi band nahi hota, isliye line 3 batayi jaati hai aur ek record lautta hai.

**Kyun ye example?** Isme cell ke andar line ka ant hai aur ek khula cell bhi, aur line number tabhi sahi hai jab dono gine jaayein.

### Brute force

Pattern se ek baar mein poora cell pakdo aur har jagah se pehle ke line ke ant dobara gino. Chalta hai, par lambi file mein har record ke liye ginti dohraayi jaati hai.

### Optimal

Characters par ek baar chalo. Quoted cell ke bahar comma cell khatam karta hai aur line ka ant record. Cell ki shuruaat ka quote us quote tak padhta hai jiske peeche doosra quote na ho. Har `\n` line mein 1 jodta hai, chahe kahin bhi ho. Cell ke andar hi text khatam ho jaaye to wo line lautao jahan wo khula tha.

## Code likho

Input padho, `read_register` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(n) hai aur extra space O(n) hai.

Aam galti: Ye maan lena ki error nahi to problem nahi. Jo reader strict nahi hai wo baaki file ko ek cell bana deta hai, aur register mein do sau calls kam ho jaati hain.

**Character alag karta hai ya note ka hissa hai, ye is par tika hai ki tum quotes ke andar ho ya nahi.**
