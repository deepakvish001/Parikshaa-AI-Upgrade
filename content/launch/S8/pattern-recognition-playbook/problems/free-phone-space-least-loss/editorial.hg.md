## Samasya

**Har app ke liye keep, clear ya delete chunkar kam se kam `S` MB khali karo, sabse kam nuksaan ke saath.**

```text
Input      Output
4 6        6
2 1 5 10
1 5 3 4
3 4 4 6
1 1 2 9
```

Apps 1, 3 aur 4 ka cache clear karne se theek 6 MB khali hota hai aur 6 points jaate hain, jo sabse kam hai.

## Samasya samjho

- Har app ko teen me se theek ek chunaav milta hai.
- `S` se zyada khali karna allowed hai aur extra kharcha nahi.
- Saare apps delete karke bhi `S` se kam ho to `-1` print karo.

> **Note:** `-1` sirf tab jab jagah ban hi na sake.

## Hal tak pahuncho

### Example 1: do apps aur chhota target

Target 5 lo. App A se 2 MB clear 1 point me ya 6 MB delete 10 me. App B se 3 MB clear 2 me ya 4 MB delete 8 me. Sirf A delete karna 10 ka padta hai. Dono clear karne se 2 + 3 = 5 MB sirf 3 points me. Jawab 3 hai.

**Kyun ye example?** Isse dikhta hai ki do chhote kaam ek bade se behtar ho sakte hain, to seedha greedy chunaav risky hai.

### Brute force

Har app ke teeno chunaav aazmao. 100 apps par ye 3^100 cases hain, namumkin.

### Optimal

Kuch apps ke baad aage ke liye sirf khali hui jagah matter karti hai, ye nahi ki kin apps se aayi. `best[x]` rakho, yaani `x` MB khali karne ka sabse kam nuksaan, aur `S` se upar ki har jagah ko `S` maano. `best[0] = 0` se shuru karo. Har app ke liye `x` ko `S` se 0 tak neeche chalo aur value `x + c` aur `x + s` tak bhejo. Neeche chalne se abhi likhi value usi app ke liye dobara use nahi hoti, to clear aur delete kabhi nahi judte. Jawab `best[S]` hai.

## Code likho

Input padho, `leastLoss` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:free-phone-space-least-loss-run]]

Time complexity O(n · S) hai aur extra space O(S) hai.

Aam galti: clear aur delete ko do alag items maanna, jisse ek app dono jagah de deta hai.

**Har group se ek chunaav: ek table, har group par ek pass, bade se chhota, target par cap.**
