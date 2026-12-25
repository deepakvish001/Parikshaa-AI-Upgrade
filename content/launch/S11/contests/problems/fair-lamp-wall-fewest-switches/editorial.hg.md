## Samasya

**Sabse kam row aur column switches dabao taaki har parchi wale lamp ki haalat sahi ho.**

```text
Input   Output
2 3 4   1
1 1 1
1 2 1
2 1 0
2 2 0
```

Parchi 1 aur 2 row 1 ko columns 1 aur 2 se alag maangti hain. Parchi 3 aur 4 row 2 ko unke barabar. Row 1 ka ek dabaav kaam kar deta hai.

## Samasya samjho

- Lamp on tab hota hai jab uske row aur column switch me se theek ek daba ho.
- Jin switches ki koi parchi nahi, unhe dabana kabhi faydemand nahi.
- Takraati parchiyan `-1` deti hain.

> **Note:** Deewar 100000 by 100000 tak ho sakti hai, to sirf parchi wale lamps ko hi chhua ja sakta hai.

## Hal tak pahuncho

### Example 1: teen parchiyan

Parchiyan (1,1) on, (2,1) on aur (2,2) off lo. Rows 1 aur 2 dono column 1 se alag hain, aur row 2 column 2 ke barabar hai. To rows 1, 2 aur column 2 ek taraf hain aur column 1 doosri taraf. Sirf column 1 dabana kaafi hai: jawab 1.

**Kyun ye example?** Isse dikhta hai ki ek group do taraf me kaise batta hai aur hum chhoti taraf kyun dabate hain.

### Brute force

Switches ka har set try karo aur har parchi check karo. 200000 switches par ye namumkin hai.

### Optimal

Har switch ka ek node banao. Parchi ek edge hai jo kehti hai ki dono sire alag hain (on) ya same (off). Unhe aise DSU me jodo jo har node ki leader se parity rakhe, aur ek hi group ke andar edge na mile to `-1` do. Group me saari parity leader ke hisaab se tay hai, to do hi choices hain: parity 1 wale dabao, ya parity 0 wale. Har group alag hai, to har ek ki chhoti ginti jodo.

## Code likho

Input padho, `fewestSwitches` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:fair-lamp-wall-fewest-switches-run]]

Time complexity O((r + c + k) log(r + c)) hai aur extra space O(r + c) hai.

Aam galti: saare groups ke liye ek hi global chunaav karna.

**Parity sharton ke ek jude group ke theek do hal hote hain.**
