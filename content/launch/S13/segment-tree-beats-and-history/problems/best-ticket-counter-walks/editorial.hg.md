## Samasya

**Road par counters khulte hain. Gharon ki ek range ke best costs ab tak ke saare dinon par jodo.**

```text
Input   Output
5 6     44
1 2 3   40
2 1 5   18
1 4 1
2 3 5
1 3 9
2 2 2
```

Ghar 4 ka counter ghar 3 se 5 ke liye jeetta hai, to unka roz ka jod din 3 par 15 se 5 ho jaata hai. Ghar 3 ka counter kabhi nahi jeetta.

## Samasya samjho

- Kisi din ke cost me wo saare counters aate hain jo us subah tak khul chuke hain.
- Jod gharon par bhi hai aur dinon par bhi.

> **Note:** Cost kabhi nahi badhte, kyunki counters kabhi band nahi hote.

## Hal tak pahuncho

### Example 1: chhe gharon par do counters

Ghar 1 par waiting time 0 hai aur ghar 6 par 2. Unke costs 0, 1, 2, 3, 4, 5 aur 7, 6, 5, 4, 3, 2 hain. Best 0, 1, 2, 3, 3, 2 hain: ghar 4 tak upar, phir neeche. Agar ab ghar 5 par waiting time 0 ka counter khule, to ghar 6 wahan 1 dega. To ghar 6 ka purana counter bekaar hai.

**Kyun ye example?** Isse padosi counters ke beech ki do lines dikhti hain, aur ek counter jo apne hi ghar par haar jaata hai.

### Brute force

Har din har ghar update karo. Ye 100000 · 60000 = 6 billion steps hain.

### Optimal

Best cost har ghar par zyada se zyada 1 badalta hai, aur naya counter theek 1 mehnga hota jaata hai. To wo ek stretch par jeetta hai ya kahin nahi. Un counters ko jagah ke order me rakho jo apne ghar par jeette hain. Agar koi padosi naye wale ko `p` par pehle se harata hai, to use chhodo. Warna un padosiyon ko hatao jinhe wo harata hai, har ek kul ek hi baar. Do counters ke beech cost ek upar jaati line aur ek neeche aati line hai. Din `t` par cost `c` badle to cost me `c` aur debt me `c · t` jodo. Total `cost · (t + 1) - debt` hai. Fenwick tree dono ko `a + b · i` lines ke roop me rakhta hai.

## Code likho

Input padho, `walkingTotal` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:best-ticket-counter-walks-run]]

Time complexity O(q log q + q log n) hai aur extra space O(n + q) hai.

Aam galti: milne ki jagah ko galat round karna, jisse ek ghar mehnga counter le leta hai.

**Dekho ki purani values kitni tezi se badal sakti hain: isse range minimum ek badla hua stretch ban sakta hai.**
