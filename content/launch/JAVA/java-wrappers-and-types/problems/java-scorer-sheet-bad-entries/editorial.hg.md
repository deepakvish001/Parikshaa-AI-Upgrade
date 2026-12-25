## Samasya

**Text ko `int` mein kaise badlein aur junk text par program crash na ho?**

```text
Input   Output
4       16 2
10
4x
6
two
```

Sample 1 mein entries `10` aur `6` number ki tarah padhi jaati hain aur inka total 16 hai. Entries `4x` aur `two` padhi nahi ja sakti, isliye junk ki ginti 2 hai.

## Samasya samjho

- Har entry text ka ek word hai.
- Total mein sirf sahi entries aati hain.
- Bahut bade aur bahut chhote numbers junk hain.

> **Note:** characters ko khud check karne ki zaroorat nahi hai.

## Hal tak pahuncho

### Example 1: mili juli sheet

`12`, `abc` aur `-2` lo. `readRuns("12", 0)` 12 deta hai. `readRuns("abc", 0)` mein parseInt throw karta hai, catch 0 deta hai, aur fallback -1 ke saath -1 deta hai. Dono answer alag hain, to program ko pata chal jaata hai ki ye junk hai. `-2` dono baar -2 deta hai. Total 10 hai aur junk ki ginti 1.

**Kyun ye example?** isme sahi number, junk aur negative number teeno hain.

### Brute force

Har character test karo, aage ek sign allow karo, phir digits ko sabse bade `int` se compare karo. Ye lamba hai aur galti aasaan hai.

### Optimal

`Integer.parseInt` ko saare rules pehle se pata hain. Use `try` ke andar call karo. Jab text sahi `int` nahi hota to wo `NumberFormatException` throw karta hai; bas wahi catch karo aur fallback return karo.

## Code likho

Input padho, `readRuns` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(total length) hai aur extra space O(1) hai.

Aam galti: sirf ye check karna ki saare characters digits hain. Tab `-5` reject ho jaata hai, aur `2147483648` phir bhi throw karta hai.

**parseInt ko decide karne do, aur uski exception catch karo.**
