## Samasya

**Har trolley ka ek bag haath me ho, tab sabse chhoti trolley limit nikaalo.**

```text
Input         Output
6 2           10
5 5 9 5 5 9
```

Limit 10 me bags 5, 5, 9 saath jaate hain: porter 9 uthata hai aur trolley par 10 rehta hai. Agle teen bags bhi aise hi. Limit 9 me do trolleys kaafi nahi.

## Samasya samjho

- Har trolley saath-saath rakhe bags leti hai, to plan matlab line ko blocks me kaatna.
- Block tab theek hai jab uska sum minus sabse bhaari bag `C` ke andar ho.
- `m` se kam trolleys bhi use kar sakte hain.

> **Note:** Porter ko hamesha apne block ka sabse bhaari bag uthana chahiye.

## Hal tak pahuncho

### Example 1: jawab sabse bhaari bag se chhota hai

1, 9, 1, 8 aur 2 trolleys lo. Limit 1 me pehli trolley 1, 9 leti hai aur porter 9 uthata hai, to 1 bachta hai. Agla bag 1 isse 2 kar deta, to nayi trolley 1, 8 se shuru hoti hai aur porter 8 uthata hai. Do trolleys kaafi hain, aur limit 0 ko zyada chahiye.

**Kyun ye example?** Sabse bhaari bag 9 hai, par jawab sirf 1 hai.

### Brute force

Prefix aur trolley count ki table har aakhri block try karti hai. Cost lagbhag `n² · m` hai, 100000 bags ke liye bahut slow.

### Optimal

Badi limit me kabhi zyada trolleys nahi lagtin, to us par binary search karo. Ek limit ke liye, block me ek bag aur aane par sum minus maximum kabhi nahi ghatta. To jo lamba block fit hai uske saare tukde bhi fit hain, aur har trolley ko jitna ho sake utna bharne se sabse kam trolleys lagti hain. Current block ka sum aur maximum rakho. Jab sum minus maximum limit se upar jaye, is bag se naya block shuru karo.

## Code likho

Input padho, `smallestLimit` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:porter-carries-one-bag-per-tro-run]]

Time complexity O(n log S), S is the total weight hai aur extra space O(1) hai.

Aam galti: search ko sabse bhaari bag se shuru karna, ya porter ko pehla na fit hone wala bag dena.

**Agar block badhne par uski cost sirf badhti hai, to greedy bharna ek pass me limit check karta hai.**
