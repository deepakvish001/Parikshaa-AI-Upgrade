## Samasya

**Threads kai kai permits, aane ke order mein, bina atke kaise lein?**

```text
Input   Output
3 5     1 | 0
a 2     - | 1
a 2     - | 2
a 1     2 3 | 0
d 1     - | 0
d 2
```

Teen platforms. Train 1 do leti hai. Train 2 aakhri ek le kar doosre ka wait karti hai; train 3 uske peeche hai. Train 1 ke jaane ke baad dono ke liye jagah hai.

## Samasya samjho

- Trains ko number aane ke order mein milta hai, special walon ko bhi.
- `|` ke baad sirf wo trains gini jaati hain jo abhi wait kar rahi hain.
- Special train ya to abhi sab leti hai ya khaali haath jaati hai.

> **Note:** fail hui try ko apna sab kiya hua wapas karna hai.

## Hal tak pahuncho

### Example 1: aadha pakde do trains

Teeno platforms chhoti trains ke paas hain. Train 4 aur 5 ko do do chahiye. Bina dhyan ke, ek platform free hota hai aur train 4 le leti hai, doosra train 5, aur ab dono doosre ka wait karti hain. Turnstile ho to sirf train 4 collect karti hai, do paati hai aur andar.

**Kyun ye example?** dono run mein platforms utne hi free hote hain, sirf jodne ka order alag hai.

### Brute force

Threads ke bina simulate karo: free ginti aur waiting list, aage wale ko jab tak fit ho lo. Rule saaf dikhta hai, par asli trains threads hain aur unhe sulane wali cheez chahiye.

### Optimal

`free` `k` permits ka semaphore hai aur `turn` ek permit ka. `enter` apne `w` permits lete waqt `turn` pakde rehta hai, isliye zyada se zyada ek train ke paas aadha hota hai, aur wo sirf departure ka wait karti hai. Baaki `turn` par order se lagti hain. `try_enter` bina block kiye `turn` leta hai, bina block kiye jodta hai, aur kam pade to har liya permit wapas karta hai. Dono raaste par `turn` chhodta hai. `leave` `turn` ko chhuye bina `w` permits release karta hai.

## Code likho

Ek `Yard` banao, input ke operations kram se us par chalao, aur har jawab print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(q * k) hai aur extra space O(q) hai.

Aam galti: `leave` ya special train ko turnstile ka wait karana, jise ek aisi train pakde hai jo `leave` ka wait kar rahi hai.

**Jab ek thread ko kai permits chahiye, to ek waqt par ek hi thread jode.**
