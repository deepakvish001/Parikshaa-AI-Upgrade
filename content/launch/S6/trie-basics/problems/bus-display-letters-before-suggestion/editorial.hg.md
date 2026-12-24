## Samasya

**Har jagah ke liye kam se kam typed letters batao jiske baad display use dikhaye, ya -1.**

```text
Input      Output
4          3 0 2 -1
pune 50
puri 80
patna 30
pur 20
```

`puri` ke tickets sabse zyada hain, to wo 0 letters par dikhta hai. `pur` ke saare letters likhne par bhi `puri` jeetta hai, to use -1 milta hai.

## Samasya samjho

- Suggestion sirf typed letters par tika hai.
- Display kuch type hone se pehle bhi jagah dikha sakta hai.
- Jagah hamesha ke liye tabhi chhupti hai jab usse behtar jagah uske poore naam se shuru ho.

> **Note:** "Zyada tickets, phir pehle wala naam" ka niyam saari jagahon ko ek pakke kram me rakhta hai.

## Hal tak pahuncho

### Example 1: ek busy jagah aur uske paas do shaant jagahein

`sonpur 7`, `sagar 4` aur `son 2` lo. Kuch type na ho to `sonpur` dikhta hai. `sa` ke baad sirf `sagar` bachta hai, to `sagar` ko 2 chahiye. `son` ke baad bhi `sonpur`, `son` se aage hai, to `son` kabhi nahi dikhta.

**Kyun ye example?** Ek jagah ko kuch letters chahiye aur doosri chhupi rehti hai, to dono tarah ke jawab dikhte hain.

### Brute force

Har jagah aur har typed length ke liye saari 20000 jagahein scan karo. Ye karib 5 billion comparisons hain.

### Optimal

Jagahon ko best se worst sort karo aur trie me daalo. Node ko jo pehle banata hai wahi uske neeche sabse achhi jagah hai, to use maalik bana do. Root sabse best jagah ka hai. Har naam par root se chalo jab tak uska apna node na mile. Chale gaye letters ki ginti jawab hai; naam pehle khatam ho to -1.

## Code likho

Input padho, `lettersNeeded` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:bus-display-letters-before-sug-run]]

Time complexity O(n log n + total letters) hai aur extra space O(total letters) hai.

Aam galti: barabari list ke kram se todna. Faisla naamon ka dictionary order karta hai.

**Rank ke kram me insert karo, to har node apna best word muft me jaan leta hai.**
