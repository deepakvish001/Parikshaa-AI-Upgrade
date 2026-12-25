## Samasya

**Kaise pakka karein ki practice kuch bhi kare, machine wapas jaaye aur sahi outcome bataya jaaye?**

```text
Input                Output
1                    T J4 E G4 D = ok 30
ok 4 ret 30 done 7
```

Job turant 30 return karti hai, `give` chalta hai aur 7 return karta hai, aur 7 phenk diya jaata hai kyunki `finally` kuch return nahi karta.

## Samasya samjho

- Har line mein sirf result nahi, calls ka order bhi dikhta hai.
- `D` ko `=` se pehle aana hai, matlab aapka promise wapasi ka intezaar karta hai.

> **Note:** fail hua `take` matlab wapas karne ko kuch nahi hai.

## Hal tak pahuncho

### Example 1: fail hota give

Machine 8 lo. Job 40 ke saath resolve hoti hai, to ab tak outcome success hai. Phir `give` 3 se reject karta hai. `finally` ke andar ka `await` 3 throw karta hai, aur ye naya error 40 ki jagah le leta hai. Line `= bad 3` par khatam hoti hai.

**Kyun ye example?** yahi ek case hai jahan job ka outcome jawab nahi hota.

### Brute force

Success wale raaste par job ke baad `give` call karo aur `catch` ke andar phir, phir error dobara throw karo. Sahi banaya ja sakta hai, par ab do copy hain, aur success par fail hua `give` aasani se catch hokar do baar chal jaata hai.

### Optimal

Pehle `take` ko kisi `try` ke bahar await karo, taaki fail hone par function turant nikal jaaye. Phir `try { return await job(number); } finally { await give(number); }` likho. `return` ka `await` function ko job khatam hone tak `try` ke andar rakhta hai. `finally` dono raaston par chalta hai, uski value ignore hoti hai, aur sirf uska apna error outcome badalta hai.

## Code likho

Input padho, `useMachine` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(q) hai aur extra space O(1) hai.

Aam galti: `await` ke bina `return job(number)` likhna, jisse job chalte hue hi `finally` chal jaata hai.

**try ke andar await ke saath return karo, aur finally ko return kiye bina safai karne do.**
