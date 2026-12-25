## Samasya

**Har jagah ek height chuno, har jodi ki limit maante hue, banane aur ramp ka kul kharcha sabse kam rakhte hue.**

```text
Input     Output
2 3 1     2
0 5 9
9 5 0
1 2 1 2
```

Sample 1 pehli jagah 0 par aur doosri 2 par banata hai, dono muft heights, aur ramp ke 2 deta hai.

## Samasya samjho

- Har height ki cost ka koi niyam nahi, isliye convex trick nahi chalti.
- Jodi fark ko rokti bhi hai aur uska paisa bhi leti hai.
- Sab jagah barabar height hamesha allowed hai, isliye jawab hota hi hai.

> **Note:** Heights ka fark un levels x ki ginti hai jahan do me se sirf ek stack x tak pahunchta hai.

## Hal tak pahuncho

### Example 1: line me teen jagahein

Teen jagahon ki line me w = 1 ke saath heights 0, 2, 2 lo. Level 1 par doosra aur teesra pahunchte hain, level 2 par bhi. Sirf pehli jodi har level par alag hai, to uska ramp 2 hai.

**Kyun ye example?** Isse dikhta hai ki ramp ka kharcha level dar level gina jaata hai.

### Brute force

Saare k^n chunaav try karo. 40 jagah aur 12 heights par ye namumkin hai.

### Optimal

Har jagah ke k − 1 nodes banao, node x ka matlab "height kam se kam x". Chain source, node 1, ..., node k − 1, sink ki capacities cost[0], ..., cost[k−1] hain, aur peeche infinite edges taaki cut ek hi baar ho. Jodi ke liye dono ke node x ko dono taraf capacity w se jodo: ye har us level par katta hai jahan sirf ek pahunchta hai. Limit ke liye ek ke node x se doosre ke node x − d tak infinite edge daalo, dono taraf se. Minimum cut hi jawab hai.

## Code likho

Input padho, `cheapestHeights` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:stack-heights-gentle-neighbour-run]]

Time complexity O(V² E) with V = n · k, far less in practice hai aur extra space O(n · k + m · k) hai.

Aam galti: ramp edge ko sirf ek direction dena.

**Ordered labels aur jodiyon ke absolute fark, chains par cut ban jaate hain.**
