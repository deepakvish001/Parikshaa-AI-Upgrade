## Samasya

**Jab word number ho bhi sakta hai aur nahi bhi, to use mark mein kaise badlein?**

```text
Input   Output
4       mark 45
45      skip AB
AB      mark 7
007     mark -5
-5      total 47
```

`45`, `007` aur `-5` `int` ki tarah padhe ja sakte hain, jisse 45, 7 aur -5 milte hain. `AB` nahi padha ja sakta, isliye wo skip hota hai aur total 47 mein kuch nahi jodta.

## Samasya samjho

- Valid matlab whole number jo `int` mein bhi aa jaaye.
- Skip hua word bilkul waise print hota hai jaise type hua tha.
- Valid mark number ki tarah print hota hai, isliye aage ke zeros aur `+` hat jaate hain.

> **Note:** jo entry fail ho wo baaki entries ko padhne se na roke.

## Hal tak pahuncho

### Example 1: ungli fisal gayi

Entries `18`, `1B` aur `20` lo. `18` ke liye `Integer.parseInt` 18 deta hai aur method `mark 18` return karta hai. `1B` par wo `NumberFormatException` throw karta hai, control `catch` block mein jaata hai, aur method `skip 1B` return karta hai. `20` ke liye phir `mark 20` milta hai. Total 38 hai.

**Kyun ye example?** beech wali entry fail hoti hai, phir bhi program uske baad wali entry padhta hai.

### Brute force

Sign aur har character khud check karo, phir digits ko `int` ki limits se compare karo. Kaam chalta hai, par lamba hai, aur range check mein galti aasaan hai.

### Optimal

`Integer.parseInt` ko saare rules pehle se pata hain: sign, digits aur `int` ki limits. Koi rule toote to wo `NumberFormatException` throw karta hai. Call ko `try` block mein rakho aur wahin se `mark` wali line return karo. Us exception ke `catch` block mein `skip` wali line return karo. Har entry ki apni call hai, isliye ek kharab entry sirf khud par asar karti hai.

## Code likho

Input padho, `readMark` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(total length) hai aur extra space O(1) hai.

Aam galti: sirf ye check karna ki saare characters digits hain. `2147483648` us check se nikal jaata hai aur parse hote waqt program crash karta hai. `Long.parseLong` se padhna use chupchaap accept kar leta hai, wo bhi galat hai.

**Jo call fail ho sakti hai use try karo aur uska exception catch karo.**
