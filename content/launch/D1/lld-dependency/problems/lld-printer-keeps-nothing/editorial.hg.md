## Samasya

**Printer ko document sirf ek call ke liye use karne do, aur use bas apni ginti yaad rahe.**

```text
Input        Output
6            3
write a 24   1
print 1 a    3
print 2 a    6
print 1 a    a
used 1
last 1
```

24 lines ko 10 lines wali 3 sheets lagti hain, ya 25 wali 1 sheet. Printer 1 ne do baar print kiya, isliye 3 + 3 = 6 sheets lagi.

## Samasya samjho

- `printDocument` ko document parameter ki tarah milta hai. Isi ko dependency kehte hain: do classes ke beech sabse halka rishta.
- `sheetsUsed` aur `lastTitle` beeti baat batate hain, isliye document ke baad ke badlaav un tak nahi pahunchne chahiye.
- Har printer object ki apni fields hain, isliye do printers ki ginti kabhi nahi milti.

> **Note:** Jo field doosre object ko pakadti hai wo kehti hai "mujhe ye hamesha chahiye". Yahan ye sach nahi hai.

## Hal tak pahuncho

### Example 1: ek photocopy ki dukaan, printer ki sheet par 10 lines

`form` naam ke page mein 11 lines hain. Print hua: 2 sheets. Phir maalik use 3 lines ka kar deta hai aur naam `slip` rakhta hai. Printer ab bhi 2 sheets aur `form` batata hai. Naye print mein 1 sheet lagti hai, to ab wo 3 aur `slip` batata hai.

**Kyun ye example?** Do sawaalon ke beech page badalta hai, aur sahi jawab wahi printer deta hai jisne page nahi rakha.

### Brute force

Saare printed documents ki list rakho aur poochhne par dono jawab nikalo. List badhti hi jaati hai, aur koi page badle to jawab bhi badal jaate hain.

### Optimal

Call ke andar hi lines aur title ek baar pooch lo. Upar round ki hui sheets jod mein daalo aur title ko text ki tarah rakho. Return ke baad document se koi link nahi bachta. Class chhoti hai, test karna aasaan hai, aur har kism ke `Document` ke saath chalti hai.

```text
   Printer - - - uses, for one call - - - > «interface»
   linesPerSheet                            Document
   sheets, lastTitle                        title(), lineCount()
   printDocument(document)                       ^
   sheetsUsed(), lastTitle()                     |
                                            Paper (the program's)

   No field of Printer holds a Document.
```

## Code likho

Ek `Printer` banao, input ke operations kram se us par chalao, aur har jawab print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(1) for a call hai aur extra space O(1) hai.

Aam galti: Jaldi mein `this.last = document` likh dena. Ye tab tak chalta hai jab tak print ke baad koi document ko chhuta nahi.

**Object sirf ek call ke liye chahiye to use parameter ki tarah lo aur jaane do.**
