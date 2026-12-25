## Samasya

**`s` ki har position ke liye usse guzarta sabse chhota tukda nikalo jo `s` me ek baar ho aur `t` me na ho.**

```text
Input   Output
abaab   3 3 2 2 3
bab
```

`abaab` aur purane letter `bab` me `aa` naya hai aur ek baar aata hai, jo positions 3 aur 4 cover karta hai. Positions 1, 2 aur 5 ko length 3 ka tukda chahiye.

## Samasya samjho

- Saboot bada hone par bhi saboot rehta hai, kyunki lamba tukda zyada baar nahi aa sakta.
- Isliye har end position ke liye sirf wahan khatam hone wala sabse chhota saboot kaam ka hai.
- `p` ka saboot ya to inme se ek hai, ya `p` ke baad shuru hone wala, peeche kheencha hua.

> **Note:** Tukda `s` me ek baar aur `t` me kabhi nahi, theek tab hota hai jab wo `s#t` me ek baar ho, jahan `#` aisa letter hai jo aur kahin nahi.

## Hal tak pahuncho

### Example 1: beech me ek naya letter

`s = aacaa` aur `t = aa` lo. Letter `c` akela saboot hai, to position 3 ko 1. Position 2 `ac` leti hai, position 4 `ca`, dono length 2. Positions 1 aur 5 `aac` aur `caa` leti hain, length 3.

**Kyun ye example?** Positions 1 aur 2 un saboot ko dikhati hain jo baad me shuru hote hain aur peeche kheenche jaate hain.

### Brute force

Har length aur har start try karo, aur dono letters me dhoondo. 100000 characters ke letters par ye bahut slow hai.

### Optimal

`s#t` ka suffix automaton banao aur gino ki har state kitni baar aata hai. Agar `s` ke kisi prefix ke state ka count 1 hai, to uska suffix link pehle se zyada baar aata hai. To wahan khatam hone wala sabse chhota saboot us link ki sabse lambi string se ek lamba hai. Phir `p` ko left se right chalao. `p` ko cover karne wale saboot length ke hisaab se heap me rehte hain. `p` ke baad shuru hone walon me sabse chhota end sabse chhota khinchav deta hai, jo suffix minimum se milta hai.

## Code likho

Input padho, `proofLengths` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:proof-piece-through-each-lette-run]]

Time complexity O((n + m) + n log n) hai aur extra space O((n + m) · alphabet) hai.

Aam galti: sirf cover karne wale saboot lena. Thoda daayein wala chhota saboot peeche kheencha ja sakta hai.

**Length badhne par uniqueness bani rehti hai, to har end ka sirf sabse chhota rakho aur sweep se jodo.**
