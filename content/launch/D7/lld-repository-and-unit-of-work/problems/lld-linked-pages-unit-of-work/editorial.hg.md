## Samasya

**Jude hue pages ke badlaav jama karo aur unhe ek saath likho, har ek ko ek baar, surakshit kram mein.**

```text
Input                  Output
8                      yes
page home - welcome    yes
page rules home mess   yes
page old home notice   3 +home:welcome +rules:mess ~old:notice
new home               3
new rules
change old
commit
written
```

Do new pages pehle aate hain, parent child se pehle, phir changed wala. Kul 3 writes.

## Samasya samjho

- Page ek waqt mein ek hi haalat mein hota hai. New aur phir changed ab bhi ek insert hai; new aur phir removed kuch bhi nahi.
- Unit ke paas page khud hai, copy nahi, isliye write mein sabse naya title dikhta hai.
- Commit ya rollback ke baad unit bilkul nayi jaisi hai.

> **Note:** Isi ko unit of work pattern kehte hain. Program batata hai kya hua, unit tay karti hai kya likhna hai.

## Hal tak pahuncho

### Example 1: ek chapter jisme do sections hain

Section s1 new register hota hai, phir uska chapter ch, phir section s2. Commit pehle s1 leta hai, dekhta hai ki ch new hai, aur ch, s1, s2 likhta hai. Baad mein ch, s1 aur s2 isi kram mein remove hote hain; commit s1, s2, ch likhta hai.

**Kyun ye example?** Wahi links jodne aur hatane ke liye ulte kram dete hain.

### Brute force

Har badlaav turant likho. Har chhote edit ka ek write lagta hai, child parent se pehle pahunch sakta hai, aur aadhe kaam ke baad kuch wapas nahi liya ja sakta.

### Optimal

Teen ordered maps rakho, aur register wale methods page ko zyada se zyada ek mein rakhein. Kram sirf `commit` jaanta hai. Ek chhota recursive method new parent ko page se pehle likhta hai, doosra neeche ke pages ko page se pehle hatata hai, aur likhi hui ids ka set doosra write rokta hai.

```text
   The program -------> UnitOfWork -------> «interface» Database
     |                  registerNew          insert(page)
     |                  registerChanged      update(page)
     |                  registerRemoved      remove(page)
     |                  commit, rollback
     |                     |
     |  changes titles     |  new, changed, removed:
     v                     v  a page is in one at most
    Page <-----------------+
    id, parent, title
```

## Code likho

Ek `UnitOfWork` banao, input ke operations kram se us par chalao, aur har jawab print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(1) to register, O(n + r²) to commit, r removals hai aur extra space O(n) hai.

Aam galti: Register karne ke kram par bharosa karna. Tab tak chalta hai jab tak sab parent pehle jodte hain, aur us din tootta hai jab koi aisa na kare.

**Badlaav aate hi note karo, aur kram ek baar tay karo, sabse aakhir mein.**
