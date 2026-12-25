## Samasya

**Bahut saare shabdon ke liye batao ki har ek, kram me aur gap ke saath, ek lambe banner par padha ja sakta hai ya nahi.**

```text
Input    Output
holika   YNYN
4
hoa
hop
lka
oz
```

`holika` me shabd `hoa` positions 0, 1 aur 5 leta hai, aur `lka` positions 2, 4 aur 5. `hop` aur `oz` me aise letters hain jo paint hi nahi hue.

## Samasya samjho

- Shabd ke letters ka kram wahi rehta hai, par chune hue banner letters saath-saath hona zaroori nahi.
- Har shabd left end se naya shuru hota hai.
- Output ek string hai, har shabd ka ek `Y` ya `N`.

> **Note:** Sabse pehla fit hone wala letter lena hamesha safe hai: isse aage ke letters ke liye banner ka sabse bada hissa bachta hai.

## Hal tak pahuncho

### Example 1: banner abacab

Positions hain `a`: 0, 2, 4; `b`: 1, 5; `c`: 3. Shabd `bcb` ke liye -1 ke baad pehla `b` lo, yaani 1. Phir 1 ke baad pehla `c`, yaani 3. Phir 3 ke baad pehla `b`, yaani 5. Jawab `Y` hai. `cc` ke liye doosra `c` hai hi nahi, to `N`.

**Kyun ye example?** Shabd ek letter do baar use karta hai, aur har baar uski apni position chahiye.

### Brute force

Har shabd ke liye banner par chalo aur letters tick karo. 30000 shabd aur 100000 letters ke banner par ye karib 3 billion steps hain.

### Optimal

Banner ko ek baar padho aur har letter ki positions ki list rakho. Lists apne aap sorted hoti hain. Har shabd me pichhli li hui position yaad rakho, shuru me -1. Har letter ke liye uski list me us se badi pehli position binary search karo. Na mile to jawab `N`.

## Code likho

Input padho, `hiddenWords` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:classic-words-hidden-in-festiv-run]]

Time complexity O(n + L log n), L is the total length of the words hai aur extra space O(n) hai.

Aam galti: pichhli position ke barabar ya badi position dhundna. Tab ek painted letter do baar use ho jaata hai, aur `ll` galat tarike se accept hota hai.

**Jab ek text par bahut sawaal hon, to text ko ek baar taiyaar karo aur har sawaal ko jump karne do.**
