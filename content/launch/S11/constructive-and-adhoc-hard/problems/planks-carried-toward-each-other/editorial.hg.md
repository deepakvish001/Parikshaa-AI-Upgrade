## Samasya

**Do takhton ko ek ek bay paas lane wale moves se ginti c ko ginti e banao, kam se kam moves me.**

```text
Input           Output
1               3 2
7               1 7 2
1 1 0 0 0 0 1   2 5 1
0 0 2 1 0 0 0
```

Takhte bays 1, 2, 7 me hain aur 3, 3, 4 par khatam hone chahiye: shifts +2, +1, −3, to teen moves lagte hain.

## Samasya samjho

- Ek move takhton ki ginti aur unke bay numbers ka jod kabhi nahi badalta.
- Daayein jaane wala takhta baayein jaane wale se baayein hona chahiye.
- Ek line unhi do takhton ke moves ko group karti hai.

> **Note:** Takhte ek jaise hain, to hum tay kar sakte hain ki kaun kahan khatam ho.

## Hal tak pahuncho

### Example 1: chaar takhte

Takhte 1, 2, 6, 7 me, chahi bays 3, 4, 4, 5: shifts +2, +2, −2, −2. Chalte jod 2, 4, 2, 0 hamesha 0 ya zyada hain. 6 ko 1 ke saath do moves me aur 7 ko 2 ke saath do moves me jodo.

**Kyun ye example?** Isse chalta jod aur queue dono dikhte hain.

### Brute force

Takhton ki saari arrangements par breadth first search; unki ginti bahut badi hai.

### Optimal

Takhton aur chahi bays ko sort karke kram me jodo. Koi plan positive shifts ke jod se kam moves me nahi ho sakta, kyunki ek move ek hi takhta daayein le jata hai. Move takhton ko kabhi door nahi karta, to sorted takhton ke har prefix ka shift jod kam se kam 0 aur poora jod 0 hona chahiye. Ye shartein kaafi bhi hain: daayein jaane walon ki queue rakho aur har baayein wale takhte ko aage se kadam do. Daayein wala kram me pehle hai, to jab tak dono ko kadam chahiye wo sakht baayein rehta hai.

## Code likho

Input padho, `carryPlanks` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:planks-carried-toward-each-oth-run]]

Time complexity O(n + planks) hai aur extra space O(n + planks) hai.

Aam galti: sirf do jod check karna, jisse takhte door jaane lagte hain.

**Invariant batata hai kya waisa rehta hai; badlav ki disha batati hai kya pahuncha ja sakta hai.**
