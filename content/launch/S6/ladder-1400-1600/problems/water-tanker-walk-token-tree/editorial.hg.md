## Samasya

**Lagataar lage tokens ke beech ke tree distances jodo.**

```text
Input            Output
5                8
50 30 70 20 40
```

30 aur 70, 50 se ek-ek step door hain. 50 se 30, 30 se 70, 70 se 20 aur 20 se 40 ki walks 1, 2, 3 aur 2 steps ki hain.

## Samasya samjho

- Token hilte nahi, to do lage tokens ke beech walk ki length fix hai.
- Do tokens ke beech theek ek raasta hai, unke common ancestor se hokar.
- Ek token ho to chalne ko kuch nahi.

> **Note:** Tokens badhte order me aayen to tree ek lambi chain ban jaata hai.

## Hal tak pahuncho

### Example 1: ek taraf chain, doosri taraf ek token

20, 10, 5, 30 lo. Depths 1, 2, 3 aur 2 hain. 20 se 10 1 step. 10 se 5 1 step. 5 se 30 me 2 upar 20 tak aur 1 neeche, yaani 3. Total 5.

**Kyun ye example?** Aakhri walk top par mudti hai, pehli do nahi.

### Brute force

Har token ko upar se chalkar lagao, phir raaste milao. Sorted order me 50000 tokens ke liye ek billion se zyada steps.

### Optimal

Naya token apne sabse paas wale chhote ya bade padosi ke neeche lagta hai, jo gehra ho, to depth usse 1 zyada. Sorted linked list se tokens ulte order me hatao to padosi mil jaate hain. Do tokens ka common ancestor unke beech ki values me sabse kam depth wala token hai. Sorted values par segment tree wo minimum deta hai, aur walk `depth[x] + depth[y] - 2 * minimum` hai.

## Code likho

Input padho, `totalWalk` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:water-tanker-walk-token-tree-run]]

Time complexity O(n log n) hai aur extra space O(n) hai.

Aam galti: har baar top se hokar chalna, ya sirf dono depths ghatana.

**BST me sorted order aur depth hi poora tree bata dete hain.**
