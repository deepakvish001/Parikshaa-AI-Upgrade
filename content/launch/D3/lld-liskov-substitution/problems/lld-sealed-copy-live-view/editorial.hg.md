## Samasya

**Family ko ulta karo, taaki padhna upar ho aur sirf asli draft par likha ja sake.**

```text
Input                     Output
7                         added
draft plan                added
write plan buy chalk      done
write plan call the bus   no-line
replace plan 1 buy pens   buy pens / call the bus
replace plan 3 go home    plan
read plan
find bus
```

Pehli line `buy pens` ban jaati hai. Teesri line hai hi nahi, isliye wo maang poori nahi hoti. `bus` shabd `plan` ki doosri line mein hai.

## Samasya samjho

- Yahan sab kuch padha ja sakta hai, aur likha sirf draft par: common hissa `lines()` hai.
- "Nayi list" paper ko caller se bachati hai, aur sealed copy ko uske source se.
- Copy lines yaad rakhti hai, view ek paper yaad rakhta hai.

> **Note:** Writable ke neeche read-only class ko hamesha kuch mana karna padta hai. Ulta rakho to kuch mana nahi karna padta.

## Hal tak pahuncho

### Example 1: school trip ki list

Draft mein `tickets` hai. Hum use seal karte hain, seal ka view kholte hain, aur draft mein `water` jodte hain. View ab bhi sirf `tickets` dikhata hai, kyunki uska source sealed paper hai.

**Kyun ye example?** Isse dikhta hai ki copies aur views ek doosre par bhi chalte hain, sirf drafts par nahi.

### Brute force

Ek `Document` jisme `readOnly` flag ho. Likhne wala har method flag dekhta hai, aur har caller ko aise inkaar ke liye taiyaar rehna padta hai jo kisi type mein likha nahi.

### Optimal

Sirf `Draft`, `Writable` ko implement karta hai. `SealedCopy` aur `LiveView`, `Readable` ko implement karte hain aur `Readable` hi lete hain, isliye unhe kisi bhi kram mein jod sakte ho. `Shelf` sirf `lines()` call karta hai, isliye wo program ke `Notice` mein bhi shabd dhoondh leta hai.

```text
  Shelf ------------------> «interface» Readable
  add, withWord      0..*         lines()
                              ^    ^    ^    ^
                              |    |    |    |
        «interface» Writable -+    |    |    +- Notice (the program's)
           add, replace            |    |
                ^                  |    +- LiveView
                |                  |       asks any Readable
              Draft                +- SealedCopy
              own lines               own lines
```

## Code likho

Ek `Shelf` banao, input ke operations kram se us par chalao, aur har jawab print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(all words) for a search hai aur extra space O(lines of every copy) hai.

Aam galti: Das lines bachane ke liye `SealedCopy` ko `Draft` ke neeche rehne dena. Wo likhne wale methods bhi le aata hai, aur uski keemat har caller bharta hai.

**Chhota vaada upar rakho aur children ko usme jodne do.**
