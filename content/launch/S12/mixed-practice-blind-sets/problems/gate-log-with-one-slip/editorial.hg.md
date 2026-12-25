## Samasya

**Log ke wo blocks gino jo zyada se zyada ek letter badalne par sahi ho jaate hain.**

```text
Input   Output
OIIO    2
```

`OIIO` me sirf `OI` aur `II` sahi banaye ja sakte hain, isliye jawab 2 hai.

## Samasya samjho

- `O` ko +1 aur `I` ko -1 gino; running total batata hai ki block ke start ke mukable kitni boats bahar hain.
- Sahi block 0 par khatam hota hai aur kabhi 0 se neeche nahi jaata.
- Ek badlav uske baad ke har running total ko 2 se ek hi taraf hilata hai.

> **Note:** Total 0 wala block jo 0 se neeche jaata hai, bach nahi sakta, kyunki koi bhi badlav total bigaad dega.

## Hal tak pahuncho

### Example 1: ek laaparwah letter

Block `IOIO` lo: total 0 hai par shuru wapsi se hota hai, to koi badlav kaam nahi aata. Block `II` ka total -2 aur sabse neecha point -2 hai. Pehla `I` badlo to `OI` banta hai, jo sahi hai.

**Kyun ye example?** Isme dono baatein dikhti hain: total tay karta hai kaunsa badlav chahiye, aur sabse neecha point tay karta hai ki wo badlav kaafi hai ya nahi.

### Brute force

Har block aur har ek badlav try karo. Ye length me cubic hai, aur running total wala quadratic version bhi 200000 letters par karib 20 billion steps leta hai.

### Optimal

Total 0 par koi badlav mumkin nahi, to sabse neecha point kam se kam 0 hona chahiye. Total +2 par ek `O`, `I` banta hai; isse values sirf girti hain, to sabse neecha point kam se kam 0 chahiye, aur tab aakhri `O` badalna kaafi hai. Total -2 par ek `I`, `O` banta hai; 0 se neeche le jaane wala pehla `I` badlo, ye tab chalta hai jab sabse neecha point kam se kam -2 ho. Ab log par ek sweep karo. Har running value ke liye un purane positions ki ginti rakho jo abhi zyada neeche nahi gire. Value 1 se hi badalti hai, isliye har step me sirf ek bucket khatam hota hai.

## Code likho

Input padho, `cleanStretches` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:gate-log-with-one-slip-run]]

Time complexity O(n) hai aur extra space O(n) hai.

Aam galti: total -2 wale blocks ko kitna bhi neeche jaane dena, ya maangna ki wo kabhi 0 se neeche na jaayein (tab koi bhi nahi ginega).

**Pehle aakhri total se cases baanto, phir poochho har case kitna neeche ja sakta hai.**
