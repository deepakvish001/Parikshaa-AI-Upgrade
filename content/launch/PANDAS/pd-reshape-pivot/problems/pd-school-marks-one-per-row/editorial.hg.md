## Samasya

**Har subject ke ek column wali sheet se har mark ki ek row kaise banate hain?**

```text
Input           Output
1               4
2 2             meena english 90
english maths   meena maths 0
ravi 70 85      ravi english 70
meena 90 0      ravi maths 85
```

Sheet mein do students aur do subjects hain, sab bhare hue, isliye chaar rows banti hain. Pehle name se aur phir subject se order hota hai.

## Samasya samjho

- Sheet ki column headings `subject` column ki values ban jaati hain.
- Khaali cell `NaN` hai aur uski row nahi banti, jabki `0` mark hai aur rehta hai.

> **Note:** subjects ki ginti har sheet mein badalti hai, isliye code mein koi subject name nahi likh sakte.

## Hal tak pahuncho

### Example 1: ek khaali cell

Students Anu aur Bala lo, subjects maths aur art. Anu ke paas `50` aur ek khaali hai, Bala ke paas `0` aur `9`. `name` fix rakh kar melt karne se chaar rows aati hain: Anu maths 50, Bala maths 0, Anu art NaN, Bala art 9. Missing mark hatane par teen bachti hain. Name aur subject se sort karne par Anu maths, Bala art, Bala maths.

**Kyun ye example?** isse dikhta hai ki khaali hat ta hai par zero rehta hai, aur melt ka order chahiye wala order nahi hai.

### Brute force

Rows aur subjects par do loops, har bhara cell list mein rakho aur sort karo, yahi kaam hota hai. Sahi hai par lamba hai, aur pandas methods ise teen lines mein keh dete hain.

### Optimal

`melt(id_vars="name")` `name` ko rakhta hai aur baaki columns ko ek ke upar ek rakhta hai, purani heading `subject` mein aur cell `marks` mein. Wo pehle subject ke saare students deta hai, phir doosre ke, isliye `name` aur `subject` se sort phir bhi chahiye. `dropna(subset=["marks"])` sirf chhoote hue tests hatata hai.

## Code likho

Input padho, `long_marks` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(s k log(s k)) hai aur extra space O(s k) hai.

Aam galti: wide sheet par `dropna` chala dena, jisse ek chhoote test ki wajah se poora student chala jaata hai.

**Melt headings ko cells mein laata hai; uske baad long table saaf karo aur sort karo.**
