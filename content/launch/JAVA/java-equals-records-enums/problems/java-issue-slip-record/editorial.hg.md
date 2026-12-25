## Samasya

**Kaunsa record parchi rakhta hai, uska fine nikalta hai, aur `HashSet` ko copy dhoondhne deta hai?**

```text
Input           Output
3               Ravi Gita 18
Ravi Gita 20    Asha Atlas 0
Asha Atlas 14   copy
Ravi Gita 20    18
```

Pehli parchi 6 din late hai aur 18 rupaye lagte hain. Doosri theek 14ve din par hai aur 0 lagta hai. Teesri teeno values mein pehli jaisi hai, isliye `copy` print hota hai. Total 18 hai.

## Samasya samjho

- 14va din abhi free hai; 15va din pehla paise wala din hai.
- Copy member, book aur days, teeno mein milti hai.

> **Note:** record ke padhne wale methods `member()` aur `book()` hain, `get` ke bina.

## Hal tak pahuncho

### Example 1: ek kitaab ke do loan

`Ira Atlas 17` daalo: set use le leta hai aur fine teen late din ka, 9 rupaye. `Ira Atlas 19` daalo: days alag hain, isliye record barabar nahi, aur 15 rupaye lagte hain. `Ira Atlas 17` phir daalo: teeno values pehli parchi se milti hain, set mana karta hai, aur `copy` print hota hai. Total 24 hai.

**Kyun ye example?** isse dikhta hai ki har component barabari mein shaamil hai.

### Brute force

Saari parchiyan list mein rakho aur har nayi ko unse field by field compare karo. 10000 parchiyon par ye lagbhag 50 million comparisons hain, aur har comparison khud likhna padta hai.

### Optimal

`record Slip(String member, String book, int days)` likho. Java constructor, teen `private final` fields, `member()`, `book()` aur `days()` methods, aur saare components wale `equals`, `hashCode` aur `toString` bana deta hai. Braces ke andar sirf `int fine()` jodo, jo `Math.max(0, days - 14) * 3` lautata hai. Program ka `HashSet` bina aur code ke copy pehchan leta hai. Sabse bada total program ke `long` mein aa jaata hai.

## Code likho

Ek `Slip` banao, input ke operations kram se us par chalao, aur har jawab print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(n) hai aur extra space O(n) hai.

Aam galti: record mein `equals` override karke sirf member aur book compare karna. Tab usi kitaab ka agla loan copy samajh kar phenk diya jaata hai.

**Saade data ke liye record lo; barabar ka matlab use pehle se pata hai.**
