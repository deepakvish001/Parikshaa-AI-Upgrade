## Samasya

**Wo runs gino jinme b me se har supply kam se kam ek aur zyada se zyada k baar ho.**

```text
Input     Output
4 2 2     6
1 2 1 3
```

k = 2 aur crates 1, 2, 1, 3 me chhe runs me dono supplies hain aur koi teen baar nahi aati. Chaaron crates wala sabse lamba run fail hota hai.

## Samasya samjho

- Crate ka bit `j` batata hai ki usme supply `j` hai.
- Supply har us crate ke liye ek baar gini jaati hai jisme wo hai.
- Run apne do siron se tay hota hai.

> **Note:** Dono shartein ulti taraf kheenchti hain: lamba run pehli ko madad karta hai aur doosri ko nuksaan.

## Hal tak pahuncho

### Example 1: ek supply

Ek supply, k = 1 aur crates 1, 0, 1 lo. Aakhri crate ke liye jagah 2 ya 3 wala left end ek holder deta hai. Jagah 1 do deta hai. To ye 2 runs jodta hai, aur jagah 1 aur 2 wale runs har ek 1, kul 4.

**Kyun ye example?** Isse dikhta hai ki ek right end ke sahi left ends paas-paas hote hain.

### Brute force

Har run try karo aur har supply gino. Ye 5 billion runs hain, har ek me 30 tak checks.

### Optimal

Right end r fix karo. Run ko baayen taraf lamba karna sirf crates jodta hai. To jin runs me koi supply k se upar nahi, unke left ends kisi jagah low se aage hain, aur r badhne par low peeche nahi jaata. Jin runs me har supply hai, unke left ends jagah high tak hain, jo har supply ke aakhri crate me sabse chhota hai. Koi supply abhi aayi hi nahi to high line se pehle hai. high - low + 1 positive ho to jodo. Har step b ka hai, aur low kul n baar hi badhta hai.

## Code likho

Input padho, `countRuns` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:complete-crate-runs-with-limit-run]]

Time complexity O(n · b) hai aur extra space O(b) hai.

Aam galti: ek window ko valid hone tak chhota karke uski lambai jodna. Uske andar ke chhote runs me koi supply chhoot sakti hai.

**At-least aur at-most niyam do left bounds dete hain; unke beech wale gino.**
