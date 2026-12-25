## Samasya

**Thele ki sabse chhoti limit batao jisme saare dabbe order me zyada se zyada `k` trips me chale jaayein.**

```text
Input       Output
5 2         6
4 2 7 3 5
```

2 trips ke liye line ek jagah kat-ti hai. 7 ke baad kaatne par load 6 aur 3 bante hain. Baaki har cut me koi load 8 ya zyada hai, isliye jawab 6 hai.

## Samasya samjho

- Trip paas-paas ke dabbon ka ek block hai, aur order badal nahi sakta.
- Load block ka sum minus uska ek sabse bada weight hai.
- `k` agar `n` ke barabar ho, to har dabba akela jaata hai aur jawab 0 hai.

> **Note:** Jawab sabse bhaari dabbe se chhota ho sakta hai, isliye search 0 se shuru honi chahiye, maximum weight se nahi.

## Hal tak pahuncho

### Example 1: beech me ek bhaari dabba

Weights 2, 9, 3, 4 aur limit 5 lo. Trip 2 leta hai (load 0), phir 9 (load 2), phir 3 (load 5). 4 jodne par load 9 ho jaata, isliye 4 se nayi trip shuru hoti hai. Limit 5 par do trips chahiye.

**Kyun ye example?** 9 wala dabba block ko bhaari banata hai, phir bhi thele par uska kuch nahi lagta.

### Brute force

Dabbon aur trips ki table se line kaatne ka har tareeka try karo. Isme karib n guna n guna k steps lagte hain, jo 100000 dabbon par namumkin hai.

### Optimal

Agar koi limit chalti hai to usse badi har limit bhi chalti hai, isliye binary search kar sakte hain. Ek limit check karne ke liye current trip ko jitna ho sake bharo. Dabba jodne par sum uske weight se badhta hai aur maximum zyada se zyada utna hi badhta hai, to load kabhi ghatta nahi. Isliye jitne zyada dabbe ho sakein lena hamesha safe hai. Trips gino aur `k` se milao.

## Code likho

Input padho, `minCartLimit` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:helper-carries-heaviest-box-ca-run]]

Time complexity O(n · log S), S is the total weight hai aur extra space O(1) hai.

Aam galti: search ko sabse bhaari dabbe se shuru karna, jaise aam splitting problem me hota hai. Tab usse chhoti limits kabhi try nahi hoti.

**Jab tay jawab ko check karna aasaan ho aur bada jawab hamesha aasaan ho, to jawab par binary search karo.**
