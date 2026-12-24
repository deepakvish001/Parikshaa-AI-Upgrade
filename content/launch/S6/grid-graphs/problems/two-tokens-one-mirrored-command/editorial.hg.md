## Samasya

**Dono gotiyon ko ek square par laane ke sabse kam commands batao.**

```text
Input   Output
2 4     2
..A.
.B##
```

`L` sirf safed goti ko chalata hai, kyunki kaali atki hai. Phir `D` safed goti ko neeche kaali par le aata hai.

## Samasya samjho

- Ek command do gotiyon ko ek saath chalata hai.
- Kaali goti ke liye left aur right ulte hain.
- Atki goti wahin rehti hai, aur doosri phir bhi chalti hai.

> **Note:** Band squares ki wajah se hi dono gotiyon ka fasla badal paata hai.

## Hal tak pahuncho

### Example 1: bina deewar wali ek row

4 squares ki row me dono siron par gotiyan hon, to `R` safed ko right aur kaali ko left le jaata hai, to wo columns 2 aur 3 par hain. Ek aur `R` unhe columns 3 aur 2 par palat deta hai. Wo kabhi ek square par nahi aatin.

**Kyun ye example?** Isse dikhta hai ki ek doosre ke paar nikalna milna nahi hai.

### Brute force

Har jaani hui jodi ko doosron se baar baar sudhaaro. Rounds jawab ke saath badhte hain aur har round me har jodi dekhni padti hai.

### Optimal

Halat dono positions se banti hai, isliye jodiyon par search karo. Zyada se zyada 625 squares hain, yani 390625 jodiyan. Har square har disha me kahan jaata hai ye pehle nikaalo, atke to wahin. Jodi se chaaron commands lagao, kaali ke liye left aur right ki table ulti. Queue me mili pehli barabar jodi jawab deti hai.

## Code likho

Input padho, `meetMoves` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:two-tokens-one-mirrored-comman-run]]

Time complexity O((n · m)^2) hai aur extra space O((n · m)^2) hai.

Aam galti: dono gotiyon ko alag-alag search karna, jisse ye chhoot jaata hai ki wo saath chalti hain.

**Kai chalti cheezein milkar ek state banti hain.**
