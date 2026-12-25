## Samasya

**Thele ki sabse chhoti limit batao jisme saare dabbe order me zyada se zyada `k` trips me chale jaayein.**

```text
Input       Output
5 2 5       9
4 2 7 3 5
```

2 trips ke liye line ek jagah kat-ti hai. 7 weight wala dabba helper ke liye bahut bhaari hai. 7 ke baad kaatne par load 13 - 4 = 9 aur 8 - 5 = 3 bante hain. Baaki har cut me load isse bada hai, isliye jawab 9 hai.

## Samasya samjho

- Trip paas-paas ke dabbon ka ek block hai, aur order badal nahi sakta.
- Load hai block ka sum minus uska sabse bada aisa weight jo `h` ya usse kam ho, agar koi hai.
- `h` se bhaari dabba hamesha thele par hi jaata hai, isliye jawab kam se kam uska weight hai.

> **Note:** Search `h` se bhaari dabbon me sabse bade se shuru hoti hai, aisa koi na ho to 0 se. Maximum weight se shuru nahi karni.

## Hal tak pahuncho

### Example 1: beech me ek bhaari dabba

Weights 2, 9, 3, 4, `h` = 9 aur limit 5 lo. Trip 2 leta hai (load 0), phir 9 (load 2), phir 3 (load 5). 4 jodne par load 9 ho jaata, isliye 4 se nayi trip shuru hoti hai. Do trips chahiye. `h` = 8 ho to 9 wale dabbe ko thele par jaana padta hai, aur limit 5 namumkin hai.

**Kyun ye example?** `h` ka chhota sa badlav ek free dabbe ko thele ka bojh bana deta hai.

### Brute force

Dabbon aur trips ki table se line kaatne ka har tareeka try karo. Isme karib n guna n guna k steps lagte hain, jo 100000 dabbon par namumkin hai.

### Optimal

Agar koi limit chalti hai to usse badi har limit bhi chalti hai, isliye binary search kar sakte hain. Pehle search ka neeche wala sira `h` se bhaari har dabbe tak uthao, taaki har dabba akela ja sake. Ek limit check karne ke liye current trip ko jitna ho sake bharo. Dabba jodne par sum uske weight se badhta hai aur free weight zyada se zyada utna hi badhta hai, to load kabhi ghatta nahi. Isliye jitne zyada dabbe ho sakein lena hamesha safe hai. Trips gino aur `k` se milao.

## Code likho

Input padho, `minCartLimit` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:helper-carries-heaviest-box-ca-run]]

Time complexity O(n · log S), S is the total weight hai aur extra space O(1) hai.

Aam galti: trip ke sabse bhaari dabbe ko free maan lena, chahe wo `h` se bhaari ho. Free wahi sabse bhaari dabba hai jo helper utha sake.

**Jab tay jawab ko check karna aasaan ho aur bada jawab hamesha aasaan ho, to jawab par binary search karo.**
