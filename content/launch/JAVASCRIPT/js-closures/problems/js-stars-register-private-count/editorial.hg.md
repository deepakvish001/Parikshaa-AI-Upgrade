## Samasya

**Har section ko uski apni star ginti kaise do jise koi overwrite na kar sake?**

```text
Input   Output
2 4     1
1 1     2
1 1     1
1 2     1
2 1
```

Section 1 mein do baar add hota hai, isliye `1` aur phir `2` dikhta hai. Section 2 ka apna register hai aur wo `1` dikhata hai. Aakhri remove section 1 ko wapas `1` par laata hai.

## Samasya samjho

- Prank register object ki koi bhi property likh sakta hai, isliye ginti property nahi honi chahiye.
- Har section ko apni ginti chahiye.
- `0` par `remove()` kuch nahi badalta.

> **Note:** jo object return karo usme sirf functions hone chahiye.

## Hal tak pahuncho

### Example 1: ek fail hua prank

Ek register banao aur `add()` teen baar call karo: ye `1`, `2`, `3` return karta hai. Ab koi `register.stars = 99` likhta hai. Object par `stars` naam ki nayi property ban jaati hai, par methods use kabhi padhte hi nahi. Wo `makeRegister` ke andar wala variable `stars` padhte hain. Isliye `count()` ab bhi `3` deta hai, aur `remove()` `2` deta hai.

**Kyun ye example?** isse dikhta hai ki same naam ki property aur variable do alag cheezein hain.

### Brute force

Ek array mein har section ka number rakhne se sahi numbers aate hain aur har operation ek step ka hai. Par array program ke kisi bhi code ke liye khula hai, to wo kuch bachata nahi.

### Optimal

Function un variables ko use kar sakta hai jo us function mein bane the jiske andar wo likha gaya, chahe bahar wala function return ho chuka ho. Isi ko closure kehte hain. `makeRegister` `let stars = 0` banata hai aur teen methods return karta hai jo use padhte aur badalte hain. Number kisi property mein nahi hai, to bahar se overwrite karne ko kuch hai hi nahi. `makeRegister` ki har call declaration dobara chalati hai, isliye har register ko apna naya variable milta hai.

## Code likho

Input padho, `makeRegister` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(q) hai aur extra space O(n) hai.

Aam galti: variable ko `makeRegister` ke bahar banana; phir saare sections ek hi number mein jodte hain.

**Closure mein rakhi cheez tak sirf un functions se pahunch sakte ho jo tum bahar dete ho.**
