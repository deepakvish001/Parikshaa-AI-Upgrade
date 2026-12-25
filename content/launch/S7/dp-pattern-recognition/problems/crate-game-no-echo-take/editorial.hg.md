## Samasya

**Sabse chhota jeetne wala pehla take batao, jab saamne wale ka pichhla take dohrana mana hai.**

```text
Input   Output
5 2     1
1 2
```

5 crates se 1 uthana jitata hai, kyunki saamne wale ko 2 uthana padta hai, aur phir tum 1 uthakar uske liye koi chaal nahi chhodte.

## Samasya samjho

- Ban har chaal ke saath badalta hai, isliye wo position ka hissa hai.
- Jo chal nahi sakta wo haarta hai, chahe crates bache hon.
- Sirf pehli chaal par ban nahi hota.

> **Note:** Crates bach bhi sakte hain, jaise 1 crate jab 1 banned ho aur wahi akela chhota size ho.

## Hal tak pahuncho

### Example 1: sirf size 1 allowed hai

2 crates par tum 1 uthate ho. Ek crate bachta hai, par saamne wala 1 nahi utha sakta, to wo haarta hai. 3 crates par bhi yahi hai: tum 1 uthao, aur 2 crates bache hone par bhi saamne wala chal nahi sakta.

**Kyun ye example?** Isse dikhta hai ki crates naav me rehte hue bhi ban khel khatam kar sakta hai.

### Brute force

Crates aur banned size ki har state search karo. Ye sahi hai, par zaroorat se m guna zyada kaam karta hai, aur memory ke bina exponential ho jaata hai.

### Optimal

r crates se take x tab jeetne wala hai jab r − x crates wale player ke paas, x banned hone par, koi jeetne wala take na ho. Ye tab sach hai jab r − x me koi jeetne wala take hi na ho, ya theek ek ho aur wo x ho. Isliye har r ke liye bas ye jaanna hai ki jeetne wale takes zero, ek ya zyada hain, aur ek ho to kaunsa. Do tak store karo aur r ko chhote se bada bharo. Jawab n ke liye rakha sabse chhota take hai.

## Code likho

Input padho, `firstTake` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:crate-game-no-echo-take-run]]

Time complexity O(n · m) hai aur extra space O(n) hai.

Aam galti: sirf crate ginti wala aam khel solve karna. Ban haarne wali position ko jeetne wali bana sakta hai.

**Jab ban ek option hataata hai, to do sabse achhe options rakhna kaafi hai.**
