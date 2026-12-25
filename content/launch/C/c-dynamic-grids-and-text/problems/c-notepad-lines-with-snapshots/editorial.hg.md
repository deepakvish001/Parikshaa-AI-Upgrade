## Samasya

**Aisa badhne wala text kaise banayein jiski saved haalatein bilkul waisi hi rahein?**

```text
Input              Output
9                  10 welcomeall
insert 1 welcome   7 welcome
insert 2 bye       no
save               text 2
type 1 all         welcome
delete 2           bye
show 1
load 1
show 1
load 2
```

Snapshot mein `welcome` aur `bye` hain. Type aur delete sirf current text badalte hain, isliye `load 1` `welcome` wapas laata hai. `load 2` aisi haalat maangta hai jo kabhi save hi nahi hui.

## Samasya samjho

- Text `Line` structs ki array hai, aur har line apne letters ki maalik hai.
- Ek snapshot kitni bhi baar load ho sakta hai.
- Jo word milta hai wo call ke baad overwrite ho jaata hai.

> **Note:** copy karne ko memory ke do level hain, line array aur letters.

## Hal tak pahuncho

### Example 1: do baar load karna

Ek line `lamp` wala text save karo. Use load karo, phir line mein `post` type karo. Agar load ne snapshot ka apna memory text ko de diya hota, to saved line bhi badal jaati, aur agla load `lamppost` dikhata. Load par nayi copy ho to `lamp` dikhta hai.

**Kyun ye example?** ek load galti chhupa leta hai; doosra use khol deta hai.

### Brute force

Har badlav ke baad har line aur line array bilkul exact size par dobara banao. Sahi hai par har baar saare letters copy hote hain.

### Optimal

`len + extra + 1` `cap` se bada ho to line apna buffer `realloc` se badhati hai. Insert line array ko waise hi badhata hai, structs ko neeche khiskata hai aur nayi line rakhta hai. Delete letters free karke upar khiskata hai. `copyText` nayi array aur har line ke naye letters leta hai. `restoreText` pehle snapshot ki copy banata hai, phir purana text free karta hai, phir copy rakhta hai.

## Code likho

Input padho, `copyText` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(q * total letters) hai aur extra space O(saves * total letters) hai.

Aam galti: snapshot ke liye `return *t;` likhna, jo teen fields copy karta hai aur saara memory share karta hai.

**Save par copy aur load par copy, taaki saved haalat ka ek hi maalik ho.**
