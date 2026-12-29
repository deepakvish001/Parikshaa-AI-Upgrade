## Samasya

**Badlavon ka group poora karo, ya uska koi nishaan mat chhodo.**

```text
Input             Output
10                queued
put a asha 100    yes
commit a          queued
take b asha 30    queued
put b ravi 30     100
get asha          yes
commit b          70
get asha          queued
take c asha 500   no
commit c          failed
state c
```

b ke commit se pehle asha ke paas 100 hi hain, aur baad mein 70. Transaction c mana hota hai aur uski state `failed` hai.

## Samasya samjho

- `add` sirf queue mein rakhta hai. Badlav ho sakta hai ya nahi, ye `commit` mein us waqt ke store se tay hota hai.
- `false` se badlav batata hai ki usne kuch nahi kiya, isliye undo karne ko kuch nahi hai.
- `Put` ko pata hona chahiye ki key thi ya nahi, kyunki key na hona aur 0 hona alag hain.

> **Note:** Badlav commands hain; transaction unhe queue karta hai, chalata hai aur wapas leta hai.

## Hal tak pahuncho

### Example 1: mess ka hisaab

Rice 50 par hai. Ek transaction rice ko 40 karta hai, dal ko 6 karta hai aur 100 rice nikaalta hai. Aakhri mana hota hai. Undo dal ko hataata hai aur rice ko 50 par wapas rakhta hai. Store aisa dikhta hai jaise koi aaya hi nahi.

**Kyun ye example?** Ek key pehle se thi aur doosri nahi, isliye dono tarah ke undo kaam aate hain.

### Brute force

Har commit se pehle store copy karo aur copy wapas rakho. Ek chhote badlav ke liye saari keys ka kharch hai, aur program ke `Note` ki diary mein `back-` wali entries nahi aati.

### Optimal

Har badlav khud ko apply aur undo karna jaanta hai. Transaction queue par chalta hai, ho chuke badlav yaad rakhta hai aur manahi par unpar ulta laut-ta hai. Ek chhota state word transaction ko uske ek ant ke baad band kar deta hai. Nayi kism ke badlav ke liye isme koi nayi line nahi lagti.

```text
   Transaction -------- queue ------> «interface» Change
   add, commit,              0..*     apply(store): yes or no
   rollback, state                    undo(store)
        |                               ^      ^      ^
        |                               |      |      |
        |                              Put    Take   Note
        v                               |      |   (the program's)
      Store <---------------------------+------+
   has, get, set, remove
```

## Code likho

Ek `Transaction` banao, input ke operations kram se us par chalao, aur har jawab print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(k) for a commit of k changes hai aur extra space O(k) hai.

Aam galti: `add` mein hi dekh lena ki paise kaafi hain ya nahi. Doosra transaction pehle paise le sakta hai, aur wo jaanch purani ho jaati hai.

**Sab ya kuch nahi ka vaada karna hai, to apna har kadam yaad rakho.**
