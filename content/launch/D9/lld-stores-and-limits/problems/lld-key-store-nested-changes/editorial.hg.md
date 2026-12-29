## Samasya

**Deadline wali keys rakho aur transaction ke saare changes wapas lo, chahe wo kitna bhi andar ho.**

```text
Input          Output
11             yes
a set tea 10   none
a begin        yes
a set tea 12   12
a begin        yes
a remove tea   12
a get tea      no
a rollback
a get tea
a commit
a get tea
a rollback
```

Andar wale transaction ne likha tha ki `tea` 12 tha, isliye uska rollback 12 wapas rakhta hai. Phir commit bahar wale ko band karta hai, aur aakhri rollback ko kuch khula nahi milta.

## Samasya samjho

- Value aur deadline ek entry hain. Dono saath rakhe, likhe aur wapas laaye jaate hain.
- Expire hui key bas wahan nahi hai. Kisi ko use time par delete nahi karna padta.
- Clock bahar se aati hai, isliye test bina ruke use aage badha sakta hai.

> **Note:** In notes ko undo log kehte hain. Inme ye hota hai ki pehle kya tha, ye nahi ki kya kiya gaya.

## Hal tak pahuncho

### Example 1: dukaan ki price list

`rice` 40 hai. Transaction khulta hai aur 45 rakhta hai, note mein 40. Andar wala 50 rakhta hai, note mein 45, aur `dal` ko 90 karta hai, note mein ki wahan kuch nahi tha. Andar ka commit dono notes bahar deta hai: bahar wala `rice` ka apna 40 rakhta hai aur `dal` ka note le leta hai. Bahar ka rollback `rice` ko 40 karta hai aur `dal` hata deta hai.

**Kyun ye example?** Isme commit ke dono cases dikhte hain: ek key jo bahar wala jaanta hai, aur ek jo nahi.

### Brute force

Har `begin` par saari entries copy karo. Hazaaron keys hon aur transaction ek hi badle, to lagbhag saara kaam bekaar jaata hai.

### Optimal

Har change ko ek hi private method se bhejo. Wo purani entry sabse andar wale transaction mein likhta hai, sirf agar us key ka note abhi nahi hai, aur phir naya likhta hai. Rollback notes wapas rakhta hai aur khud kuch note nahi karta. Commit unhe bahar bhejta hai. Har store ki apni entries aur apna stack hai, isliye do stores kabhi takraate nahi.

```text
   Store ------------------> «interface» Clock
   set, setFor, get             now()
   remove, keys                   ^
   begin, commit, rollback        |
     |          |              HandClock (the program's)
     | 0..*     | 0..*  a stack, the innermost on top
     v          v
   Entry <--- Undo notes: key -> the entry before, or nothing
   value, deadline
```

## Code likho

Ek `Store` banao, input ke operations kram se us par chalao, aur har jawab print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(1) for a change, O(changed keys) for a rollback or commit hai aur extra space O(n + changed keys) hai.

Aam galti: Andar ke commit ko final maan lena. Bahar wala transaction ab bhi rollback ho sakta hai, isliye uske notes ko pata hona chahiye ki andar wale ne kya badla.

**Change wapas lena hai to yaad rakho ki pehli baar chhune se pehle wahan kya tha.**
