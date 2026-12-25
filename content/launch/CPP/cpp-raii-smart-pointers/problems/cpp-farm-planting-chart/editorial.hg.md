## Samasya

**Apne nodes own karne wale ped se ek card aur uske neeche sab kaise kaatte hain?**

```text
Input      Output
7          1 1
add 50     1 2
add 30     1 3
add 70     1 4
add 20     3 4
depth 20   2 2
cut 30     0 2
depth 20
```

Chautha card, 20, level 3 par 30 ke neeche hai. `cut 30` do nodes destroy karta hai, isliye do bachte hain, aur 20 ab nahi milta.

## Samasya samjho

- Har node ka theek ek owner hai: uske upar wala `unique_ptr`.
- Doosra number zinda nodes ki ginti hai, isliye leak turant dikhta hai.

> **Note:** ye aam tree delete nahi hai: neeche ke cards upar nahi aate.

## Hal tak pahuncho

### Example 1: ek shaakh

40, 60, 55 aur 70 add karo. 60, 40 ke right mein hai, aur 55 aur 70 uske neeche. `cut 60`: upar se `root->right` wale link tak jao, uske neeche ke nodes gino, jo 3 hain, aur us link ko reset karo. Sirf 40 bachta hai, aur `add 55` ab use seedha 40 ke neeche tangta hai.

**Kyun ye example?** ek `reset()` ne bina kisi `delete` ke teen nodes hata diye.

### Brute force

Saare numbers list mein rakho aur har command ke liye insertions dobara chala kar har parent nikaalo. Ye links follow karne se bahut zyada kaam hai, aur cuts ise uljha dete hain.

### Optimal

`unique_ptr<Node>*` ke saath chalo, taaki ant mein tumhare paas owner khud ho, chahe wo `root` ho ya child link. `add` mein khaali owner ko `make_unique<Node>(x)` milta hai. `cut` mein subtree gino aur `reset()` karo: node ka destructor chalta hai, uske members `left` aur `right` destroy hote hain, aur aise hi neeche tak. Ye destruction recursive hai, jo yahan safe hai kyunki chart kabhi 4000 cards se gehra nahi hota.

## Code likho

Ek `Chart` banao, input ke operations kram se us par chalao, aur har jawab print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(q * h) hai aur extra space O(q) hai.

Aam galti: `release()` call karna, jo pointer bhool jaata hai aur poori shaakh leak karta hai.

**Ek owner ko kaato, unique_ptr poori shaakh saaf kar dega.**
