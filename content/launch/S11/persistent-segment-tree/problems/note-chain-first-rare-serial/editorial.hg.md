## Samasya

**Notes ke tree par locked sawaalon me upar wali chain me t se kam baar likha sabse chhota serial batao.**

```text
Input           Output
7 5 1           4
2 1 3 1 2 1 3   2
1 2 3 2 5 6     4
4 4             2
0 5             3
5 1
7 6
4 0
```

Doosre sample ka teesra sawaal note 4 par khatam hone wali chaar notes ki chain hai. Serial 1 aur 2 do-do baar hain, to jawab 3 hai.

## Samasya samjho

- Chain `v` se sirf upar jaati hai aur usme theek `m` notes hote hain.
- Jis serial ke `t` se kam zikr hain, zero bhi, wo pakka nahi.
- Sawaal `i` ka jawab diye bina sawaal `i + 1` padh nahi sakte.

> **Note:** Lock ki wajah se sawaalon ko sort nahi kar sakte. Har version maujood rehna chahiye.

## Hal tak pahuncho

### Example 1: t-th zikr

Upar se serials 4, 1, 4, 1 wali chain lo aur t = 2. Sabse neeche wale note par 1 ka doosra nearest zikr depth 2 par hai aur 4 ka depth 1 par. 3 notes ki chain depth 2 se shuru hoti hai, to 1 pakka hai aur 4 nahi, par jawab 2 hai jiska koi zikr nahi.

**Kyun ye example?** Isse dikhta hai ki har serial ka ek number har length m ke liye faisla kar deta hai.

### Brute force

Har sawaal par m notes chalo aur gino. 30000 notes ki chain par 15000 sawaal karodon steps hain.

### Optimal

Fixed v ke liye serial x chain me pakka theek tab hai jab uske t-th nearest zikr ki depth kam se kam `depth[v] - m + 1` ho. Us depth ko f(x) kaho, ya 0 jab t se kam zikr hon. Parent se child par f sirf child ke serial ke liye badalta hai. To har note ko ek path copy se apna version milta hai. Tree walk har serial ki depths ka ek stack rakhta hai jisse t-th nearest mile. Har node apne neeche ka minimum f rakhta hai, aur descent wo sabse left serial deta hai jiska f limit se kam hai.

## Code likho

Input padho, `missingSerial` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:note-chain-first-rare-serial-run]]

Time complexity O((n + q) log n) hai aur extra space O(n log n) hai.

Aam galti: branch chhodte waqt depth stacks se pop na karna.

**Har value ki t-th latest position rakho, aur "t se kam" ek minimum descent ban jaata hai.**
