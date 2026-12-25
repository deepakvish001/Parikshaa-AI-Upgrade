## Samasya

**Families ki line rakho jisme aage se serve ho, peeche se log jaayein aur line ulti ho sake.**

```text
Input        Output
7            3
JOIN rao 3   5
JOIN sen 2   sen
TURN         9
JOIN rao 4   rao
SERVE 3      rao 6
FRONT        NOT ENOUGH
SERVE 10
```

Turn ke baad sen aage aur rao peeche hai. Chaar rao peeche wale group me judte hain. 3 serve karne par aakhri aadmi rao ka hai, aur sirf 6 bachte hain, isliye SERVE 10 mana ho jaata hai.

## Samasya samjho

- Group ek family ke saath khade log hain.
- TURN kisi ko nahi hilata, bas badalta hai ki aage kaun sa sira hai.
- Mana hua command kuch nahi badalta.

> **Note:** Numbers bahut bade ho sakte hain, to har aadmi ki alag entry nahi chalegi.

## Hal tak pahuncho

### Example 1: do join ke beech ek turn

JOIN amit 2, phir TURN, phir JOIN amit 1 lo. Turn ke baad peeche wala group amit ka hi hai, to line me 3 ka ek group hai.

**Kyun ye example?** Isse dikhta hai ki line ka peeche wala sira direction par tika hai.

### Brute force

Har aadmi ki ek entry rakho. Ek command 10^9 log jod sakta hai, to memory aur time dono fail.

### Optimal

(name, count) groups ka deque, ek flag `turned` aur total rakho. Flag ke hisaab se aage ek sira ya doosra hai. Har group ek baar banta aur ek baar hatta hai, to average cost constant hai.

## Code likho

Ek `TicketLine` banao, input ke operations kram se us par chalao, aur har jawab print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:turning-counter-queue-families-run]]

Time complexity O(1) amortised per command hai aur extra space O(q) hai.

Aam galti: total check karne se pehle log hata dena, jisse mana hua command bhi line badal de.

**Deque ulta karne ke liye data mat hilao, flag palto.**
