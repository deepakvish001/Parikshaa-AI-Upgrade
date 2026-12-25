## Samasya

**Har khet ke liye un mixes ko gino jinme zyada se zyada k banned chemicals hain.**

```text
Input     Output
3 2 3 1   1 2
1 6 7
1 2
```

Khet 1 me sirf chemical 0 allowed hai. Mix 1 fit hai. Mix 6 me chemicals 1 aur 2 hain, dono banned, aur mix 7 me bhi do banned hain. To sirf ek mix usable hai.

## Samasya samjho

- Ek number chemicals ka set hai.
- Mix ke banned chemicals wo bits hain jo mix me hain par khet ke set me nahi.
- Barabar mixes alag-alag ginte hain.

> **Note:** Khet ko ye farak nahi padta ki kaun se banned chemicals hain, sirf kitne hain, aur ginne layak mixes me ye ginti 2 se zyada nahi.

## Hal tak pahuncho

### Example 1: teen chemicals aur k = 1

Mixes 3, 5 aur 6 hain aur khet me sirf chemical 0 allowed hai. Mix 3 me chemical 1 banned hai, yani ek, to ginte hain. Mix 5 me chemical 2 banned hai, to ginte hain. Mix 6 me chemicals 1 aur 2 banned hain, to nahi. Jawab 2 hai.

**Kyun ye example?** Isme ek mix limit se theek bahar hai, jise seedhi ginti baaki jaisa hi maan leti.

### Brute force

Har khet ke liye saare mixes dekho. 60000 aur 60000 par ye 3.6 billion checks hain.

### Optimal

`f[j][v]` rakho: un mixes ki ginti jo ab tak ke bits par `v` se milte hain aur unme `j` banned chemicals hain. Ek bit lo, aur do sets jo sirf usi me alag hain: `low` uske bina aur `high` uske saath. `high` ke liye chemical allowed hai, to wo dono groups ko same `j` par leta hai. `low` ke liye wo banned hai, to chemical ke bina wale mixes `j` par rehte hain aur chemical wale `f[j - 1][high]` se aate hain. `j` ko `k` se neeche update karo taaki purani values padhi jaayein. Har khet ke liye `k + 1` tables jodo.

## Code likho

Input padho, `usableMixes` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:spray-mixes-with-few-banned-ch-run]]

Time complexity O(n + 2^m · m · k + q · k) hai aur extra space O(2^m · k) hai.

Aam galti: pehle seedhe subsets ginna aur phir har round me ek extra chemical jodna. Do banned chemicals wala mix do kram se pahunchta hai aur do baar gina jaata hai.

**Exceptions ki limit bas ek chhoti extra dimension ban jaati hai.**
