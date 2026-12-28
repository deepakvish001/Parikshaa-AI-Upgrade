## Samasya

**Tool ko theek karo taaki epoch tabhi better gina jaaye jab wo kept epoch ko haraye.**

```text
Input                       Output
1                           3 5 0.50000000
8 2 0
4 3 2 1.5 1 0.75 0.5 0.25
4 3 2.5 3.5 3 3.25 3 3.5
```

Epoch 3 ka loss sabse kam hai, 2.5, aur agle do epochs uske upar rehte hain, isliye run 5 par rukta hai. Mila hua tool 3.5 se 3 ki giravat dekh kar epoch 5 ko better keh deta hai.

## Samasya samjho

- `patience` lagataar aise epochs ginta hai jo better nahi hain.
- Theek `gain` jitna neeche hona better nahi hai.
- Gap kept epoch ka hai, stop epoch ka nahi.

> **Note:** Training loss gire aur validation loss chadhe, to aam taur par model rows ratne laga hai. Dono ke beech ka gap batata hai ki baat kitni aage gayi.

## Hal tak pahuncho

### Example 1: hilte hue chadhna

Validation 5, 2, 4, 3, 6, patience 3 aur gain 0. Epoch 2 loss 2 ke saath rakha gaya. Phir 4, 3 aur 6 sab 2 ke upar hain, isliye lagataar teen epochs haare aur run 5 par ruka. Padosiyon ki tulna karne wala tool 3 ko 4 se neeche dekhta hai, epoch 4 rakhta hai aur ginti phir se shuru karta hai.

**Kyun ye example?** Chadhte raaste mein ek chhoti giravat hi galti dikhane ke liye kaafi hai.

### Brute force

Kept epoch se agle `patience` epochs dekho aur pehle better epoch par jao. Koi na mile to window ka ant hi stop hai.

### Optimal

Harane ke liye ek hi number rakho: kept epoch ka loss. Epoch better ho to wo rakha jaata hai, uska loss naya number banta hai, aur ginti 0 ho jaati hai. Warna sirf ginti badhti hai. Mila hua program har epoch ke baad ye number badal deta tha.

## Code likho

Input padho, `when_to_stop` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(n) hai aur extra space O(1) hai.

Aam galti: Bar ko ab tak ke sabse kam loss par le aana, chahe wo epoch rakha na gaya ho. Tab dheemi, lagataar giravat kabhi gain nahi ginti.

**Bar sirf kept epoch ke saath hilta hai.**
