## Samasya

**Ek hi call se board ko kisi bhi tarah ka notice sunane do.**

```text
Input                  Output
4                      lost bottle, ask in room 7
lost 1 bottle 7        match reds vs blues at 4
match 1 reds blues 4   lost bottle, ask in room 7
announce 1             match reds vs blues at 4
announce 1
```

Board 1 par ek lost notice aur ek match notice hai. Dono apni line khud banate hain, aur lines lagne ke kram mein aati hain, do baar.

## Samasya samjho

- `Notice` ek vaada hai: jiske paas `text()` hai, wo board par lag sakta hai.
- Har class ke fields alag hain, aur board unhe kabhi nahi dekhta.
- `announce()` list return karta hai aur board par kuch nahi badalta.

> **Note:** Ek method call karna aur object ko tay karne dena ki kya ho, isi ko polymorphism kehte hain.

## Hal tak pahuncho

### Example 1: hostel ka board, do shaam

Board par ek khoya chhaata hai aur ek exam jo 2 din door hai. Pehli shaam wo "in 2 days" kehta hai. Ek din beetta hai aur wo "in 1 days" kehta hai. Chhaate wali line dono baar wahi hai.

**Kyun ye example?** Isse dikhta hai ki board ko har baar phir se poochhna hai, purana jawab yaad nahi rakhna.

### Brute force

Har notice ko uski kism ka ek shabd do aur `announce()` mein `if` se har line banao. Lost aur match ke liye ye chalta hai. Exam ka koi branch nahi, aur har nayi kism method ko aur lamba karti hai.

### Optimal

Line ke shabd wahin rakho jahan unka data hai: `LostNotice` item aur room jaanta hai, isliye wo line wahi likhta hai. Board khud notices ko list mein rakhta hai aur har announce par sabse `text()` maangta hai. Tab nayi kism sirf ek nayi class hai, aur badalne wala text hamesha taaza hai.

```text
       «interface»
         Notice <------------- NoticeBoard
         text()        0..*    pin(notice)
        ^    ^    ^            announce()
        |    |    |
  LostNotice |  ExamNotice (the program's)
         MatchNotice
```

## Code likho

Ek `NoticeBoard` banao, input ke operations kram se us par chalao, aur har jawab print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(n) for an announcement hai aur extra space O(n) hai.

Aam galti: `pin` mein hi `text()` call karke shabd rakh lena. Sab theek lagta hai, jab tak agle din koi notice apni baat na badle.

**Objects ko rakho aur jawab tab maango jab chahiye.**
