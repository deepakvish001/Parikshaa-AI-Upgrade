## Samasya

**Do aamne-saamne rows ko aise rango ki awning ke daam aur same rang ke fines ka total sabse kam ho.**

```text
Input   Output
2 2 3   10
1 2
6 5
1 3
4 3
1 1 5
2 1 2
2 2 4
```

North stalls 1 aur 2 me red lete hain. South stalls 4 aur 3 me blue lete hain. Har crossing red aur blue ko jodti hai, to koi fine nahi aur total 10 hai.

## Samasya samjho

- Har stall ke do daam hain.
- Fine tabhi lagta hai jab crossing ke dono sire ek jaise dikhen.
- Saari crossings north se south jaati hain.

> **Note:** Choices crossings ki chains se judi hain, isliye koi stall akele tay nahi ho sakta.

## Hal tak pahuncho

### Example 1: ek crossing jiska fine dena sasta hai

Ek north aur ek south stall lo. Dono ke liye red 2 aur blue 7 ka hai, aur ek crossing ka fine 4. Do red me 2 + 2 + 4 = 8 lagta hai. Ek red aur ek blue me 9. To fine dena behtar hai.

**Kyun ye example?** Kabhi mehngi awning se fine accha hota hai, aur method ko dono tolne padte hain.

### Brute force

Saare rang ke tareeke try karo. 400 stalls ke saath ye namumkin hai.

### Optimal

Minimum cut points ko source side aur sink side me baantta hai aur paar karne wali edges ka daam leta hai. Wo farak ka daam leta hai, par hum same rang par fine lagate hain. Saari crossings north se south hain, to sides ko alag padho: source side ka matlab north me red aur south me blue. Ab same rang ka matlab alag sides hai. Har rang ka daam us edge par rakho jo us case me cut hoti hai, har crossing ko dono taraf capacity `c` do, aur minimum cut hi jawab hai. Ise Dinic ke maximum flow se nikalo.

## Code likho

Input padho, `cheapestAwnings` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:facing-stalls-awning-two-colou-run]]

Time complexity O((p + q)^2 · (p + q + m)) hai aur extra space O(p + q + m) hai.

Aam galti: south row me dono daam ulta karna bhoolna, ya crossing edge sirf ek taraf jodna.

**Bipartite graph me ek side ulti karne se "same bura hai" badal kar "alag bura hai" ho jaata hai.**
