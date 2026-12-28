## Samasya

**Tree ko do tareekon se tay leaves tak ugao aur batao kaunse nodes khule aur har khet kahan pahuncha.**

```text
Input               Output
1                   2 0 2
8 1 3 1             9.333333
1 1 2 2 4 4 30 44   1 1 1 1 1 1 3 4
1                   2 0 1
2                   99.000000
3                   3 3 3 3 4 4 2 2
4
5
6
7
8
```

Pehle cut ke baad do leaves intezaar mein hain, gains 8.333333 aur 98. Sirf ek aur khul sakti hai. Richest style 98 leta hai aur 9.333333 par rukta hai; level style pehle left jaata hai aur 98 bacha rehta hai.

## Samasya samjho

- `k` leaves ke budget ka matlab hai zyada se zyada `k - 1` baar kholna.
- Numbers banne ke kram mein milte hain, right se pehle left.
- Jo leaf kat nahi sakti wo dono styles mein leaf hi rehti hai.

> **Note:** Richest style bhi greedy hai. Abhi chhote gain wali leaf ke andar agle step ka bada gain chhupa ho sakta hai.

## Hal tak pahuncho

### Example 1: paanch khet

Yields 0, 2, 0, 20, 30, budget 3. Root khet 3 ke baad katta hai: node 1 mein 0, 2, 0 aur node 2 mein 20, 30. Unke gains 2/3 aur 50 hain. Richest node 2 kholta hai aur error 8/3 bachta hai. Level node 1 kholta hai aur error 52 bachta hai.

**Kyun ye example?** Ek shor wale kone mein lagbhag saara error hai, aur styles ka farq wahin sabse zyada dikhta hai.

### Brute force

Har step se pehle har leaf ka sabse achha cut dobara dhoondho. 300 leaves par ye lagbhag 45,000 baar dhoondhna hai.

### Optimal

Leaf kholne se koi doosri leaf nahi badalti, isliye sabse achha cut ek hi baar nikalta hai, leaf bante samay, kul lagbhag 600 baar. Intezaar karti leaves ko rows aur cuts ke saath rakho. Richest sabse bada gain chunta hai, level sabse chhota number, kyunki wahan numbers upar se neeche aur left se right badhte hain.

## Code likho

Input padho, `grow` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(d n log n) for each level of the tree, plus O(budget^2) hai aur extra space O(n d) hai.

Aam galti: Sirf do sabse nayi leaves ko dekhna. Isse ek hi branch mein utarte jaate ho aur wo purani leaf chhoot jaati hai jo ab sabse richest hai.

**Har intezaar karti leaf ko ek list mein rakho; style bas usmein se chunne ka rule hai.**
