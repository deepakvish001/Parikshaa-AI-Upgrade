## Samasya

**Bikhri hui naamon ki line ko arrows wali saaf chain kaise banaoge?**

```text
Input               Output
ravi  meena kabir   ravi > meena > kabir
```

`ravi  meena kabir` line mein teen naam hain. Double space sirf ek gap hai, isliye chain mein do arrows hain: `ravi > meena > kabir`.

## Samasya samjho

- Naamon se pehle, beech mein aur baad mein kitne bhi spaces ho sakte hain.
- Arrow sirf do naamon ke beech aata hai, kisi end par nahi.

> **Note:** ek naam ho to koi arrow nahi.

## Hal tak pahuncho

### Example 1: bade gaps wali line

Line mein `sam`, chaar spaces, `ira`, ek space, `jo` lo. Har ek space par kaatne se `sam`, teen khaali tukde, `ira` aur `jo` milte, aur jodne par arrows ke beech kuch nahi hota. Bina argument ka `split()` sirf `sam`, `ira`, `jo` deta hai. Jodne par `sam > ira > jo` banta hai.

**Kyun ye example?** ye dikhata hai ki khaali tukde kyun nahi aane chahiye.

### Brute force

Characters par chalo, letters dikhen to naam banao, aur space aane par naam khaali na ho to save karo. Phir naamon ko ek ek karke arrow ke saath jodo. Sahi hai par lamba.

### Optimal

Bina argument ka `line.split()` line ko lagataar spaces par kaatta hai aur dono ends ke spaces bhi chhod deta hai. `" > ".join(names)` arrow wala text sirf padosiyon ke beech rakhta hai, isliye akela naam waisa hi lautta hai. Separator pehle likhte hain aur list brackets ke andar jaati hai. Time line ki length ke saath badhta hai.

## Code likho

Input padho, `duty_chain` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(n) hai aur extra space O(n) hai.

Aam galti: `split(" ")` call karna, jo extra spaces ke liye khaali strings rakhta hai.

**Words mein todo, phir beech mein jo text chahiye usi se jodo.**
