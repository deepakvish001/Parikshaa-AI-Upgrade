## Samasya

**Barriers ranges par aate aur jaate hain. Range ke har section ke wo minute jodo jab us par theek ek barrier tha.**

```text
Input      Output
3 5        17
1 0 1 3    12
1 4 2 3
3 9 1 3
2 10 2
3 12 2 3
```

Minute 9 par section 1 ke 9 slow minute hain. Section 2 aur 3 ke sirf 4 hain, kyunki doosri team ne unhe minute 4 par band kar diya.

## Samasya samjho

- "Slow" matlab theek ek barrier. Do barriers bhi ginti rok dete hain, jaise zero barriers.
- Samay saare sections ke liye beetta hai, sirf event wale sections ke liye nahi.

> **Note:** Team sirf apne barriers hatati hai, to ginti kabhi 0 se neeche nahi jaati.

## Hal tak pahuncho

### Example 1: tag jise khisakna padta hai

Left half me ginti 0 aur 1 hai, right half me 1 aur 2. Sabse chhoti ginti 0 hai, aur 5 minute beette hain. Tag kehta hai: ginti 0 ko 0 minute, ginti 1 ko 5 minute. Left half ise waise hi leta hai. Right half me sabse chhoti ginti 1 hai, to wahan tag ban jaata hai: sabse chhoti ko 5 minute, ek upar ko 0.

**Kyun ye example?** Dono halves me ek slow section hai, par har half me wo alag group me baitha hai.

### Brute force

Har event par har section dekho. Ye 200000 · 30000 = 6 billion steps hain.

### Optimal

Ginti kabhi negative nahi hoti, to ginti 1 ya to flyover ki sabse chhoti ginti hai ya usse ek upar. Har block ke liye sabse chhoti ginti, us par ke sections aur ek upar ke sections rakho. Event se pehle beete minute root par sahi group ko do. Tag me har group ka ek time hai. Neeche jaate waqt dono children ki sabse chhoti ginti compare karo. Jo neeche hai wo tag waise hi leta hai. Jo child ek upar hai wo use khiskata hai. Jo do ya zyada upar hai wo koi time nahi leta.

## Code likho

Input padho, `slowMinutes` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:one-barrier-minutes-run]]

Time complexity O(n + q log n) hai aur extra space O(n + q) hai.

Aam galti: child ko parent ki us sabse chhoti ginti se compare karna jo ruke hue additions se badal chuki hai. Dono children ko aapas me compare karo.

**Tag groups ki baat karta hai, to jab bhi child apne groups ko alag naam deta hai, tag ka anuvaad karo.**
