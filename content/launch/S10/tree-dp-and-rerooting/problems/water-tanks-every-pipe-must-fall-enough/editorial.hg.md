## Samasya

**Tankiyon ko kam se kam kharch me aise hilao ki har tanki apne feeder se kam se kam drop jitni neeche ho.**

```text
Input   Output
3       4
5 9 2
1 2 1
1 2
0 1
```

Sirf tanki 1 se 2 wala pipe toota hai. Tanki 1 sasta sira hai, to wo 4 upar jaati hai.

## Samasya samjho

- Drop ek minimum hai: isse zyada girna theek hai.
- Tanki ka kharcha uska weight guna jitne metre wo hili.
- Har tanki ka ek hi feeder hai, to pipes ek rooted tree banate hain.

> **Note:** Har unchai me uske raaste ke drops jodo. Tab har niyam "child parent se upar nahi" ban jaata hai, aur kharcha nahi badalta.

## Hal tak pahuncho

### Example 1: ek parent aur do unche bachche

Jharna 0 par weight 3 ke saath, aur do child 10 par, har ek weight 2, koi drop nahi. Jharne ko ek metre uthane ka kharcha 3 hai aur bachat 2 + 2 = 4. To wo poora 10 tak jaata hai, 30 me, 40 nahi.

**Kyun ye example?** Akela koi child iske layak nahi; dono milkar hain.

### Brute force

Tanki banaam candidate unchai ki table me n² cells hain, karib 2.5 billion.

### Optimal

f(x), yaani upar wali tanki x par ho to subtree ka kharcha, convex hai, aur parent apni unchai tak koi bhi unchai de sakta hai, to sirf girta hua hissa matter karta hai. Uske mod max-heap me slope size ke saath rakho. Children jodna heaps merge karna hai. b se doori guna w jodna, b ko 2w ke saath daalna hai. Ab daayein sire par w slope badhta hai: use upar se hatao aur take guna b se doori bharo. Leftist heap log time me merge karta hai.

## Code likho

Input padho, `tankCost` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:water-tanks-every-pipe-must-fa-run]]

Time complexity O(n log n) hai aur extra space O(n) hai.

Aam galti: sirf child ko hilana, ya har pipe ka ek sira alag alag theek karna.

**Tree par convex kharcha bas mod points ka thaila hai jise merge karna hai.**
