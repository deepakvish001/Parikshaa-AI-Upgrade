## Samasya

**Jobs ko time aur priority se chalao, aur tasks ko ek doosre ka intezaar karne do bina kisi gol chakkar mein phanse.**

```text
Input                 Output
9                     yes
add bake 5 10 0 ok    yes
add mix 1 0 0 ok      yes
add clean 3 0 20 ok   yes
after bake mix        no
after mix bake        clean mix
run 0                 bake
run 10                clean
run 20                0 20
runs clean
```

bake mix se zyada zaroori hai, par baad mein due hai aur mix ka intezaar karta hai. mix se bake tak ulta link chakkar bana deta, isliye mana hota hai.

## Samasya samjho

- `Job` ek method ke peeche ka kaam hai. Scheduler nahi jaanta ki wo kya karta hai.
- `Task` job ke aas paas ka plan hai: due time, repeat, priority aur kiska intezaar hai.
- Theek se chalna ek baar mein hamesha ke liye yaad rehta hai, due time har run ke baad badalta hai.

> **Note:** Kaam ko `run` method wale object ki tarah dena command pattern hai.

## Hal tak pahuncho

### Example 1: ek line mein teen tasks

c ko b ka intezaar hai, aur b ko a ka. Sab due hain, aur c ki priority sabse badi hai. Sirf a chal sakta hai. Uske baad b khulta hai, b ke baad c. Ek hi call a, b, c deta hai.

**Kyun ye example?** Shuru mein bani list ke saath sirf a chalta.

### Brute force

Har baat ka alag map rakho: due time, priority, repeat, links. Phir har method sabko chhooti hai, aur task cancel karte waqt har map yaad rakhna padta hai.

### Optimal

Task khud `canRun` ka jawab deta hai, khud ko doosre se milata hai aur run ke baad khud ko badalta hai. Scheduler tasks ko naam se rakhta hai aur ek hi kadam dohrata hai: sabse achha chuno, chalao, phir dekho. Naye link ke liye wo `other` se un sab tak jaata hai jinka wo intezaar karta hai; `name` mil gaya to mana karta hai.

```text
  Scheduler                                Task
  add, runAfter    ------------------->    priority, due, every, order
  cancel, runDue     0..*, by name         wentWell, canRun(now)
      ^                                     |  |        ^    |
      |                                     |  |        |    | waits
      |                                     |  |        +----+ for 0..*
      |                                     |  |
      | add, while it runs                  |  +--> «interface» Job
      +------------ the program's jobs ----------->     run(now)
                                      implement
```

## Code likho

Ek `Scheduler` banao, input ke operations kram se us par chalao, aur har jawab print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(t) for each run, besides the links hai aur extra space O(t²) hai.

Aam galti: Due tasks ko ek baar sort karke list par chalte jaana. Tab tak chalta hai jab tak koi run doosre task ko khol na de ya job naya na jod de.

**Jab ek kadam duniya badal sakta hai, to agle kadam se pehle duniya ko phir dekho.**
