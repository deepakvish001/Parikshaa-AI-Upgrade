## Samasya

**s ko repeat karke bane pehle N letters se, bina overlap ke ek ke baad ek kaati gayi t ki copies gino.**

```text
Input      Output
gogoxxgo   7
go
19
```

gogoxxgo ki ek copy me wo teen stickers kaat-ti hai aur saare 8 letters use hote hain. Do copies se 6, aur bache 3 letters se ek aur.

## Samasya samjho

- Har cut pichhle cut ke baad ki sabse pehli poori copy hai.
- Copy ek s se agle s me ja sakti hai.
- N letter letter chalne ke liye bahut bada hai.

> **Note:** Kisi position par t shuru hota hai ya nahi, ye sirf position modulo s ki length par tika hai.

## Hal tak pahuncho

### Example 1: chakkar se pehle kuch cuts

s = abcabcab aur t = abc lo. Place 0 se cuts 3, 3 aur phir 5 letters lete hain aur dobara place 3 par pahunchte hain. To pehla cut ek baar hota hai, aur agle do cuts ka chakkar har 8 letters par repeat hota hai.

**Kyun ye example?** Isse dikhta hai ki cycle pehle letter se shuru hona zaroori nahi.

### Brute force

N letters likho aur t ko baar baar dhoondho. N 10^18 tak ho sakta hai.

### Optimal

s ko |s| + |t| - 1 length tak repeat karke us par t ke liye KMP chalao aur copy shuru hone wali jagahein mark karo. Ek bhi na ho to jawab 0 hai. s ki do lengths par peeche se chalkar har jagah se agle start ki doori milti hai, aur |t| jodne par agle cut ke use hue letters. Place 0 se chalo aur har place ke liye use hue letters aur kate stickers yaad rakho. Place dobara aaye to N me jitne poore chakkar aayein skip karo, phir ek ek cut se khatam karo. Pehle aur baad me zyada se zyada |s| cuts hain.

## Code likho

Input padho, `countCuts` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:brand-stickers-cut-from-repeat-run]]

Time complexity O(|s| + |t|) hai aur extra space O(|s| + |t|) hai.

Aam galti: Overlap wali copies ginna, ya positions ke liye 32-bit numbers lagana.

**Jab sirf position modulo n matter kare, to lambi simulation ek chhota raasta aur ek cycle hai.**
