## Samasya

**Un gaon ke groups gino jinhe map ki renumbering aapas me badal sake, aur sabse bade group ka size batao.**

```text
Input   Output
6       5 2
1 2
1 3
2 4
2 5
3 6
```

Centre gaon 1 hai. Uski dono taraf ke shapes alag hain, to gaon 2 aur 3 alag hain. Sirf gaon 2 ke neeche ki do leaves badli ja sakti hain, jisse 5 kismein aur sabse bada size 2 milta hai.

## Samasya samjho

- Map par naam ka koi matlab nahi. Sirf shape matter karta hai.
- Ek kism ke do gaon aisi renumbering se badle ja sakte hain jo har sadak wahi rakhe.
- Ek gaon ho to `1 1`.

> **Note:** Har renumbering tree ke centre ko wahin rakhti hai. Isliye centre sahi root hai.

## Hal tak pahuncho

### Example 1: do barabar arms aur ek lambi arm

Gaon 1 ke arms 1-2, 1-3 aur 1-4-5 lo. Centre gaon 1 hai. Gaon 2 aur 3 ek hi parent ke neeche leaves hain, to ek kism. Gaon 4 ka ek child hai, to wo alag hai. Kismein {1}, {2, 3}, {4}, {5} hain, aur jawab 4 aur 2 hai.

**Kyun ye example?** Isse dikhta hai ki parent aur shape dono ka barabar hona zaroori hai.

### Brute force

Har gaon se poore tree ka shape likho aur compare karo. Ye n baar poora tree hai, 50000 gaon ke liye bahut slow.

### Optimal

Leaves ko layer-layer chheelo jab tak ek ya do gaon bachein. Do hon to unki sadak ke beech helper node daalo aur wahan root karo. Neeche se upar, children ke numbers ki har alag sorted list ko ek naya number do. Phir upar se neeche har gaon ko parent ki kism aur apne shape number ke pair se number do. Har kism ke asli gaon gino, helper node chhod kar.

## Code likho

Input padho, `kindsOfVillages` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:villages-that-look-alike-on-ma-run]]

Time complexity O(n log n) hai aur extra space O(n) hai.

Aam galti: gaon 1 par root karna, ya do me se sirf ek centre lena. Tab mirror images alag dikhte hain.

**Tree me ek jaise nodes centre tak har kadam par ek jaise hote hain.**
