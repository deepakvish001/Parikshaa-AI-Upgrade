## Samasya

**Har student ke 60 haan ya naa kaise rakhein aur kai dino ke sawaal ek saath kaise poochhein?**

```text
Input       Output
2 7         2
mark 1 1    1
mark 1 60   58
mark 2 60   000000000000000000000000000000000000000000000000000000000001
days 1      eaten 3
both 1 2
nobody
show 2
```

Student 1 ka bit 0 aur dono students ka bit 59 set hai. Dono sets ke AND mein ek bit hai, sabke OR mein do, to 58 din khaali rehte hain. `show 2` `1` par khatam hota hai.

## Samasya samjho

- Din `d` bit `d - 1` mein rehta hai.
- `flip` saare 60 din badalta hai, jo kabhi mark nahi hue unhe bhi.
- `show` din 1 se shuru hota hai.

> **Note:** `int` mein sirf 32 bits hote hain, 60 din nahi aa sakte.

## Hal tak pahuncho

### Example 1: do marks ke baad flip

Ek student lo. Din 3 aur 4 mark karo, phir flip: bits 2 aur 3 ab 0 hain aur baaki 58 bits 1. `days` 58 deta hai aur `full` naa kehta hai. Din 3 aur 4 dobara mark karo to saare 60 bits set hain, to `full` haan kehta hai. `show` tab saath ones print karta hai.

**Kyun ye example?** isse dikhta hai ki `flip` poore record par chalta hai aur `all` ko har bit chahiye.

### Brute force

`bool ate[200][61]` rakho aur har sawaal par dino par loop chalao, `nobody` ke liye har student aur din par. Ek `nobody` mein 12000 tak steps, yahan theek hai, par har sawaal ka loop haath se likhna padta hai.

### Optimal

`bitset<60>` 60 bits rakhta hai aur set operations seedha deta hai. `set`, `reset` aur `flip` bits badalte hain, `count` ones ginta hai, `all` poochhta hai ki har bit set hai ya nahi, `&` dono ke common din rakhta hai, aur `|` kisi ke bhi din jodta hai. `show` ke liye `to_string` lekar ulta karo, kyunki wo bit 59 pehle likhta hai.

## Code likho

Ek `Register` banao, input ke operations kram se us par chalao, aur har jawab print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(q * n) hai aur extra space O(n) hai.

Aam galti: `to_string()` waisa hi print karna aur baayen wale character ko din 1 samajhna.

**Bitset fixed size ka chhota set hai; yaad rakho uska text bade bit se chhote bit tak jaata hai.**
