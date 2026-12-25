## Samasya

**Sabse lambi walk dhoondho jo side se jude plots par ho aur har step strictly unchi fasal par jaaye.**

```text
Input   Output
2 3     6
1 2 3
9 5 4
```

Heights 1, 2, 3, 4, 5, 9 saare chhah plots se ek saanp jaisa raasta banate hain, to jawab 6 hai.

## Samasya samjho

- Walk kahin se bhi shuru ho sakti hai aur chaaron disha me mud sakti hai.
- Barabar height par step nahi, to walk kabhi kisi plot par wapas nahi aa sakti.

> **Note:** Heights sirf badhti hain, to kisi plot se best walk tay hai aur pichhle raaste par depend nahi karti.

## Hal tak pahuncho

### Example 1: ek chhota square

2 by 2 khet lo jiski rows 4, 3 aur 1, 2 hain. 4 se koi uncha nahi, to 1. 3 se 4 milta hai, to 2. 2 se 3 milta hai, to 3. 1 se 2 milta hai, to 4.

**Kyun ye example?** Ye dikhata hai ki har plot ka jawab unche plots ke jawab se banta hai.

### Brute force

Bina memory ke har plot se har walk follow karo. Right aur neeche badhte khet me walks ki ginti 100 by 100 ke raaston jitni badhti hai, jo bahut zyada hai.

### Optimal

Plot ki value wahan se shuru hone wali sabse lambi walk rakho. Ye 1 plus unche padosiyon ki sabse badi value hai. Depth first search se nikalo aur save karo, to har plot ek hi baar solve hota hai aur har padosi jodi do baar dekhi jaati hai. Depth 10000 se zyada nahi. Interviewer bina recursion wala version maang sakta hai: plots ko height se sort karke unchi se neechi taraf bharo.

## Code likho

Input padho, `longestClimb` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:classic-rising-path-farm-plots-run]]

Time complexity O(r · c) hai aur extra space O(r · c) hai.

Aam galti: Barabar heights allow karna, jisse cycle banta hai. Ek aur galti greedy se sabse chhote unche padosi par jaana.

**Jab step sirf upar hi jaayen, to har cell ka best result yaad rakho.**
