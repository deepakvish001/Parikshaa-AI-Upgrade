## Samasya

**Apni class ko aisa kaise banayein ki us par kai baar, aur ek saath, walk ho sake?**

```text
Input       Output
7           mill tank depot
add depot   mill tank
add mill    mill>tank tank>depot
add tank
move 1
list
head
ahead 1
```

`move 1` se `mill` pehla ban jaata hai, to ek walk `mill`, `tank`, `depot` deti hai. `ahead 1` ki do walks har stop ko agle ke saath jodti hain.

## Samasya samjho

- `for...of`, spread aur destructuring teeno `[Symbol.iterator]()` call karte hain.
- Do naam destructure karna walk ko beech mein rok deta hai.

> **Note:** walks doosri walks ke andar bhi chal sakti hain.

## Hal tak pahuncho

### Example 1: walk ke andar walk

Stops `x`, `yz` lo. Bahar wali walk `x` leti hai aur andar ki walk shuru karti hai, jo `x` aur `yz` deti hai. Uske baad bhi bahar wali walk doosri jagah par honi chahiye aur `yz` le.

**Kyun ye example?** ek saanjhi position ho to andar ki walk bahar wali ko khatam kar deti.

### Brute force

Har walk se pehle saare stops naye array mein copy karo aur uska iterator lautao. Ye sahi hai, bas har walk par extra memory lagti hai.

### Optimal

`*[Symbol.iterator]()` likho aur stops ko `yield*` karo. Generator function call karne se naya generator object banta hai, to har walk ki position apni hoti hai. Ring ke liye array ko walk ke order mein rakho: `move` pehle `k % n` stops kaat kar ant mein daalta hai, `drop` `shift` hai aur `add` `push`.

## Code likho

Ek `Route` banao, input ke operations kram se us par chalao, aur har jawab print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(q * n^2) hai aur extra space O(n) hai.

Aam galti: route ko hi apna iterator bana dena aur position ek field mein rakhna.

**Iterable data rakhta hai, har iterator apni jagah rakhta hai.**
