## Samasya

**Aisi keys ki plates kaise gino jo koi bhi number ya koi bhi word ho sakti hain?**

```text
Input        Output
4            1
add s ravi   2
add s ravi   0
ask n 5      1
size
```

`ravi` do baar add hota hai, isliye answers 1 aur 2 hain. Number `5` ke paas kuch nahi, aur key sirf ek hai.

## Samasya samjho

- Number `7` aur text `7` ki ginti alag honi chahiye.
- Text key aisa word ho sakta hai jo plain object mein pehle se hota hai.

> **Note:** kisi key ke baare mein poochhne se wo add nahi honi chahiye.

## Hal tak pahuncho

### Example 1: constructor naam ka student

Khaali register par `ask s constructor` lo. `const plates = {}` ho to `plates["constructor"]` ko ek built-in function mil jaata hai, isliye `0` ki jagah ajeeb text aata hai. `Map` mein aisi koi entry nahi, `get` `undefined` deta hai, aur `?? 0` use `0` bana deta hai.

**Kyun ye example?** object ko todne ke liye ek aam word kaafi hai.

### Brute force

`[key, count]` pairs ka array rakho aur `===` se dhoondho. Ye sahi hai, par har operation poora array chalta hai, worst case mein lagbhag 10^8 comparisons.

### Optimal

`Map` keys ka type badle bina compare karta hai, isliye `7` aur `"7"` alag rehte hain. Usmein sirf wahi hota hai jo aap `set` karte ho, isliye koi word khaas nahi. `get` aur `set` average constant time lete hain, aur `size` alag keys pehle se ginta hai. `add` purani ginti `?? 0` se padhta hai, ek jodta hai aur rakh deta hai.

## Code likho

Input padho, `makeRegister` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(q) hai aur extra space O(n) hai.

Aam galti: user se aaye words ke liye `{}` ko dictionary banana.

**Keys bahar se aayein to `Map` lo.**
