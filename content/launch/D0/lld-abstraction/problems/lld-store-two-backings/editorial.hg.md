## Samasya

**Ek store do baar likho, memory mein aur aisi file par jo sirf badhti hai, jawab ek jaise.**

```text
Input             Output
6                 true
put theme dark    true
put lang hindi    false
put theme light   light
get theme none    lang theme
keys              3 put theme light
file
```

Do keys nayi hain aur ek value badli hai. File mein teeno `put` calls ki ek ek line hai, jabki stores ke paas sirf do keys hain.

## Samasya samjho

- `Store` anokhe cases bhi tay karta hai: key ka na hona, doosra remove, badli hui value.
- Fallback caller chunta hai, isliye kisi value ka chhupa matlab "nahi hai" nahi hota.
- Lines itihaas hain. Abhi kya rakha hai, ye unhe kram se padhne par milta hai.

> **Note:** Jo file sirf nayi lines leti hai use log kehte hain, aur use dobara padhna replay hai.

## Hal tak pahuncho

### Example 1: phone ki settings

`put mode on`, `put mode off`, `remove mode`, `put font big` se chaar lines banti hain. Naya store unhe padhta hai: `mode` on, phir off, phir gayab, aur `font` big. Uske paas ek key hai, aur file mein abhi bhi chaar lines.

**Kyun ye example?** Isse dikhta hai ki store bina nayi line ke dobara ban jaata hai.

### Brute force

Har sawaal par file ko ant se dhoondho. Jawab sahi hain, par har ek saari lines padhta hai, aur key na hone ka niyam memory se thoda alag likh dena aasaan hai.

### Optimal

`MemoryStore` map aur niyam rakhta hai. `FileStore` ke andar ek `MemoryStore` hai, jise wo lines se ek baar bharta hai, aur har badlaav par ek line jodta hai. Tab key na hone ke niyam ek hi jagah hain, isliye dono alag nahi ho sakte.

```text
                «interface»
                   Store
        put, get, remove, keys
             ^              ^
             |              |
       MemoryStore      FileStore -------> LineFile
       values           values             append, lines
                        (from the lines)
```

## Code likho

Ek `Store` banao, input ke operations kram se us par chalao, aur har jawab print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(1) for put, get and remove, O(k log k) for keys hai aur extra space O(n) hai.

Aam galti: Key hai ya nahi ye dekhne se pehle `drop` likhna. Tab file wala true kehta hai jahan memory false kehti hai, aur file bekaar badhti hai. Doosri galti hai apne hi `put` se replay karna, jo har line phir likh deta hai.

**Do classes ka contract tabhi ek hai jab wo anokhe cases par bhi ek jaisa jawab dein.**
