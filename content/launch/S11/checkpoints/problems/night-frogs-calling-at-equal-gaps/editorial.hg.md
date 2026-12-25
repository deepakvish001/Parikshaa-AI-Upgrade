## Samasya

**Har sawaal ke liye wo kismein gino jinki ghante l se r ke andar wali calls ke gaps barabar hain.**

```text
Input         Output
6 3           2
1 2 1 2 1 1   1
1 5           2
1 6
4 6
```

Ghante 1 se 5 me do steady kismein hain. Ghanta 6, gap 2 ke baad gap 1 laata hai, to kism 1 bahar ho jati hai. Ghante 4 se shuru karo to uski do hi calls bachti hain.

## Samasya samjho

- Sirf `l` aur `r` ke beech ki calls compare hoti hain.
- Ek ya do calls hamesha steady hain.
- Jo kism range me bolti hi nahi, wo ginti me nahi.

> **Note:** Kism steady hai ya nahi, ye parts ka jod nahi hai, isliye range ke do aadhe hisson ko seedha jod nahi sakte.

## Hal tak pahuncho

### Example 1: ek kism, paanch calls

Ek kism ghante 1, 4, 7, 9, 11 par bolti hai. Ghante 7 par wo har left end se steady hai. Ghante 9 par gap 3 se 2 ho jata hai, to left end ghante 4 ke baad hona chahiye. Ghante 11 par gap 2 chalta hai, to block ab bhi ghante 4 ke baad se shuru hota hai.

**Kyun ye example?** Isse dikhta hai ki sirf gap badalne par block ka start hilta hai, aur start do call pehle wali call par jata hai.

### Brute force

Har sawaal ke ghante padhkar har kism ki calls likho. 40000 ghanton par 40000 sawaal ho to ye ek billion se zyada steps hain.

### Optimal

Right end r ko fix karke aage badhao. Ek kism ke liye sahi left ends ek block hain, kisi call ke theek baad se uski aakhri call tak. Kism dobara bole to purana block hatao aur naya jodo. Start tabhi badalta hai jab naya gap pichhle gap se alag ho; tab wo pichhli calls me se doosri aakhri call ke theek baad jata hai. Range add aur point read wala Fenwick tree r par khatam hone wale har sawaal ka jawab deta hai.

## Code likho

Input padho, `steadyCallers` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:night-frogs-calling-at-equal-g-run]]

Time complexity O((n + q) log n) hai aur extra space O(n + q) hai.

Aam galti: Gap badalne par block ko pichhli call ke baad se shuru karna. Do calls phir bhi steady hain.

**Poocho ki kaun se left ends achhe rehte hain, aur right end badhne par wahi block update karo.**
