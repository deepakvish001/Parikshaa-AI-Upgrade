## Samasya

**Har din batao ki likhi sadkein tootne ke baad kitne gaon town tak pahunchte hain.**

```text
Input       Output
6 2         3
1 1 2 2 3   4
2 4 2
2 6 5
```

Din 1 par gaon 4 aur 2 likhe hain. 2 ke subtree me 2, 4 aur 5 hain, 4 pehle se andar hai, to 3 gaon kate aur 3 bache. Din 2 par 6 aur 5 ke subtrees alag ek-ek gaon hain, to 4 bache.

## Samasya samjho

- `parent[v]` gaon `v` ke upar wala gaon hai; town gaon 1 hai.
- `v` ke upar ki tooti sadak `v` aur uske neeche ke sab gaon kaat deti hai.
- Har din saari sadkein theek se shuru hota hai.

> **Note:** Likha hua gaon kisi doosre likhe gaon ke neeche ho sakta hai. Use do baar nahi ginna.

## Hal tak pahuncho

### Example 1: ek tooti sadak doosri ke andar

Path 1, 2, 3 lo aur gaon 1 ka doosra child 4. 3 ke upar aur 2 ke upar ki sadak todo. 2 ke neeche ka hissa {2, 3} hai, jisme 3 pehle se hai. To 2 gaon kate, aur gaon 1 aur 4 bache.

**Kyun ye example?** Dono likhe gaon town se neeche ek hi line par hain, aur seedha jodne wala yahin galat hota hai.

### Brute force

Har din town se search karo aur tooti sadak paar mat karo. 50000 dino aur 50000 gaon par ye karib 2.5 billion steps hain.

### Optimal

Depth first order har subtree ko positions ka ek block deta hai, apni position se uske size jitni jagah tak. Aise do blocks ya to nested hote hain ya alag. Isliye likhe blocks ko start se sort karo, pichhle gine block ka end rakho, aur size tabhi jodo jab block us end par ya uske baad shuru ho.

## Code likho

Input padho, `linkedCounts` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:villages-still-linked-after-la-run]]

Time complexity O(n + K log K), K is the sum of all k hai aur extra space O(n) hai.

Aam galti: pichhle gine block ki jagah pichhle likhe gaon se compare karna. Teesra gaon abhi bhi bade block ke andar ho sakta hai.

**Subtree ek range hai, aur subtrees ki ranges kabhi cross nahi karti.**
