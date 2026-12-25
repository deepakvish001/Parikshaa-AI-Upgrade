## Samasya

**Barabar batches ke shuru hone ke minute aise chuno ki sabse bada delay sabse chhota ho.**

```text
Input   Output
3 5     1
0 20
3 8
9 13
```

Batch 3 minute 9 par aata hai aur use 5 minute chahiye, to wo kam se kam 1 minute late hai. Baaki do waqt par ho sakte hain, to jawab 1 hai.

## Samasya samjho

- Batch ek baar shuru ho gaya to roka nahi ja sakta.
- Dryer ruk sakta hai, chahe batches ready hon.
- Delay kabhi 0 se kam nahi hota.

> **Note:** Saare batches me wahi `p` minute lagte hain. Alag lambai ke saath ye sawaal bahut kathin hai.

## Hal tak pahuncho

### Example 1: do urgent batches

`p = 4` lo. Ek patient batch 0 par aata hai, aur do urgent 2 par, deadline 10 ke saath. Urgent walon ko 10 se ulta pack karo: wo 6 par aur 2 par shuru hote hain. Pehla 2 par shuru hota hai, jo 2 + 4 se kam hai, to 2 - 4 = -2 aur 2 ke theek beech me kuch shuru nahi ho sakta. Isliye patient batch 0 par shuru nahi ho sakta.

**Kyun ye example?** Akela ek urgent batch 0 par start hone deta, do milkar nahi.

### Brute force

Saare kram try karna `n!` hai, 20 batches par bhi namumkin.

### Optimal

Delay ko aadha karke dhoondho, kyunki bada delay kabhi mushkil nahi hota. Ek delay ke liye arrivals ko aakhri se pehle tak dekho. Har deadline ke liye ab tak ke batches ulta pack karo, jitna late allowed ho. Sabse chhota pehla start `c` hai. Agar `c` arrival `t` se pehle hai, to delay fail hai. Agar `c < t + p` hai, to `c - p` aur `t` ke theek beech me shuru hua batch `c` ke baad khatam hoga aur ye packing tod dega, to ye region sabke liye mana hai. Aage ki packing uske left end par koodti hai. Jab koi check fail nahi hota, to regions ke bahar sabse urgent ready batch shuru karna har deadline rakhta hai.

## Code likho

Input padho, `leastDelay` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:cinnamon-dryer-equal-batches-run]]

Time complexity O(n^2 log(answer range)) hai aur extra space O(n) hai.

Aam galti: Shuru karne se pehle sirf agla urgent batch dekhna.

**Kabhi kabhi greedy tabhi sahi hai jab pata ho ki use kab ruk jaana hai.**
