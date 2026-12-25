## Samasya

**Log ko usi jagah chhota karo taaki har run apna letter aur length ban jaaye, aur nayi length lautao.**

```text
Input          Output
ddddsFFFssss   7
               d4sF3s4
```

Runs hain `dddd`, `s`, `FFF` aur `ssss`. Ye `d4`, `s`, `F3` aur `s4` bante hain, jo jodne par `d4sF3s4` hai, length 7.

## Samasya samjho

- Input string hi array `chars` hai, har jagah par ek letter.
- Function ke baad array ki sirf pehli `length` jagahein gini jaati hain.
- 1 ki ginti kabhi nahi likhi jaati.

> **Note:** Constant extra memory ka matlab hai ki tum log jitna lamba doosra array nahi bana sakte.

## Hal tak pahuncho

### Example 1: ek lamba run aur ek pair

`aaaaaaaaaaabb` lo, yaani gyarah `a` aur do `b`. Reader jagah 11 par kood jaata hai. Writer jagah 0 se 2 me `a`, `1`, `1` rakhta hai. Agla run `bb` hai, to wo `b`, `2` rakhta hai. Jawab `a11b2` hai, length 5.

**Kyun ye example?** Isme do digit wali length hai aur uske baad ek aur run, yahi do jagah code aam taur par tootta hai.

### Brute force

Log ko runs me kaato aur letters aur lengths jodkar nayi string banao. O(n) time lagta hai par O(n) extra memory bhi, jo sawaal allow nahi karta.

### Optimal

`read` ko run ke shuru par rakho aur `end` ko tab tak badhao jab tak letter wahi rahe. Run ki length `end - read` hai. `write` par letter rakho, phir length 1 se zyada ho to uska har digit, aur `read = end` karo. `k` length ka run zyada se zyada `k` jagah leta hai, isliye `write` kabhi bina padhe letters se aage nahi jaata. Har letter ek baar padha jaata hai.

## Code likho

Input padho, `squash` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:classic-squash-scorer-ball-log-run]]

Time complexity O(n) hai aur extra space O(1) hai.

Aam galti: length ko ek hi character me likhna. 9 tak chalta hai aur 10 par toot jaata hai.

**Ek index group padhta hai, ek jawab likhta hai, aur likhne wala peeche rehta hai.**
