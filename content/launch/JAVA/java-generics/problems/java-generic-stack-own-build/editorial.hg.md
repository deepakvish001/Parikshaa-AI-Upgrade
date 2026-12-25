## Samasya

**Kaunsi ek hi class plate numbers ka dher bhi ban sake aur name chits ka bhi?**

```text
Input    Output
6        7
P 7      12
P 12     asha
W asha   1 0
LP 2
TP
TW
```

Plates pehle `7` phir `12` hain, to `12` upar hai aur depth 2 par `7` hai. Do baar uthane par `12` aur `asha` hatte hain, har ek apni pile se. Ek plate bachti hai.

## Samasya samjho

- `T` ek object mein `Integer` hai aur doosre mein `String`.
- `pop` pile ko badalta hai, `look` nahi.
- Har object ko apni list chahiye, isliye list `static` nahi hoti.

> **Note:** depth upar se ginti hai, neeche se nahi.

## Hal tak pahuncho

### Example 1: chhoti si chit pile

`om`, `jai`, `sia` isi order mein push karo. List `om, jai, sia` hai aur `sia` upar hai. `look(1)` index `3 - 1 = 2` par hai, to `sia`. `look(3)` index `0` par hai, to `om`. `look(4)` maujood items se zyada maangta hai, to `null`. `pop` `sia` hata deta hai, ab `look(1)` `jai` hai.

**Kyun ye example?** isme top, sabse neeche wala aur zyada badi depth, teeno dikhte hain.

### Brute force

Top ko index `0` par rakho. Answer sahi aata hai, par har push aur pop baaki saare items khiskata hai, worst case mein bees crore moves tak.

### Optimal

`ArrayList<T>` apne end mein ek step mein add aur remove karta hai aur khud bada ho jaata hai. Top aakhri index hai. `n` items wali list mein depth `d` ka index `n - d` hai. List khaali ya chhoti ho to use chhoone se pehle hi `null` return karo. Ab compiler check karta hai ki chit pile mein sirf naam jaayein, aur `pop` bina cast ke `String` deta hai.

## Code likho

Ek `Pile` banao, input ke operations kram se us par chalao, aur har jawab print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(q) hai aur extra space O(q) hai.

Aam galti: list ko `static` field banana, jisse saari piles ek hi list share karti hain aur plates chits mil jaate hain.

**Type parameter se pile ek baar likho aur har tarah ke item ke liye use karo.**
