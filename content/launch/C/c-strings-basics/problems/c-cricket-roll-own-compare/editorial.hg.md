## Samasya

**Do naam haath se kaise order karein ki capitals ka koi asar na ho?**

```text
Input         Output
2             -1 1
anil arun     0 5
kapil kapil
```

`anil` aur `arun` mein pehle letters match karte hain aur doosre, `n` aur `r`, alag hain, to jawab `-1` hai aur ek character match hua. `kapil` khud se paanchon match karta hai aur `0` deta hai.

## Samasya samjho

- Jawab sirf order hai, `-1`, `0` ya `1`, character codes ka difference nahi.
- `*same` shuru se match hoti positions ginta hai aur pehle mismatch par ruk jaata hai.

> **Note:** `ravi` `ravindra` se pehle aata hai kyunki wo pehle khatam hota hai.

## Hal tak pahuncho

### Example 1: ek naam jo doosre ki shuruaat hai

`Om` aur `OMKAR` lo. Position 0 `o` par match, position 1 `m` par. Position 2 par pehle naam mein `'\0'` hai aur doosre mein `k`. Loop `i = 2` par rukta hai. `0` `k` ke code se chhota hai, to jawab `-1` hai, aur do characters match hue.

**Kyun ye example?** end mark khud order tay kar deta hai, length nikalne ki zaroorat nahi.

### Brute force

Dono naam ki small-letter copy banao, pehli alag jagah dhoondo, aur wahan compare karo. Sahi hai, par do extra arrays lagte hain.

### Optimal

Ek index dono strings par chalao jab tak `a[i]` `'\0'` na ho aur lowered characters barabar hon. `b` pehle khatam ho to uska `'\0'` match nahi karega, loop apne aap ruk jaayega. Phir `i` par ke lowered characters compare karo. Har `char` ko `tolower` mein `unsigned char` banakar do.

## Code likho

Input padho, `compareNames` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(n) hai aur extra space O(1) hai.

Aam galti: raw characters compare karna, jisse `Zaheer` `amit` se pehle aa jaata hai kyunki capital ke codes chhote hain.

**End mark sabse chhota character hai, isliye chhota prefix bina extra kaam ke pehle aata hai.**
