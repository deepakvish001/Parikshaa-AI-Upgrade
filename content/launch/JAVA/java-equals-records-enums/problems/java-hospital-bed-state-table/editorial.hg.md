## Samasya

**Chaar bed states kaise likhen ki har ek apna charge aur apni chaalein jaane?**

```text
Input   Output
2 6     OCCUPIED 180
e 1 b
h 1 2
e 1 d
e 1 a
h 1 1
s 1
```

Booking bed 1 ko `BOOKED` banati hai, to do ghante ke 60. Wahan discharge allowed nahi, isliye ignore hota hai. Arrive se wo `OCCUPIED` hota hai, aur ek ghanta 120 jodta hai, total 180.

## Samasya samjho

- Refuse hua event error nahi hai; state bas wahi rehti hai.
- Ghante us state ke rate par bill hote hain jisme bed us waqt hai.
- Bill `int` ki range paar kar sakta hai.

> **Note:** `show` constant ka apna naam print karta hai, jo `toString` muft deta hai.

## Hal tak pahuncho

### Example 1: cancel hui booking

Bed 1 book hota hai aur 3 ghante beette hain: bill 90. Event `x` cancel karta hai, to wo `FREE` hai; 5 ghante mein kuch nahi judta. Ab wo seedha `a` se arrive karta hai, 2 ghante ke 240 aur, phir discharge. Bill 330 hai aur koi bed occupied nahi.

**Kyun ye example?** isme cancel, free samay aur seedha arrival, teeno hain.

### Brute force

States ko array mein rakho aur har `t` par sab beds jodo. 60000 beds aur hazaron summaries mein ye arbon steps hain, jo bahut slow hai.

### Optimal

`FREE(0)`, `BOOKED(30)`, `OCCUPIED(120)` aur `CLEANING(10)` declare karo, number ko `final` field mein rakho, aur har constant abstract `next` override kare. Phir `Ward` chaal ke liye kabhi nahi poochhta ki state kaunsi hai: wo `old.next(e)` call karta hai. Wo `total` rakhta hai jo `pass` mein badhta hai, aur `occupied` jo purani state `OCCUPIED` ho to ghatta hai aur nayi ho to badhta hai. Summary bas do reads hai.

## Code likho

Ek `BedState` banao, input ke operations kram se us par chalao, aur har jawab print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(n + q) hai aur extra space O(n) hai.

Aam galti: `rate * hours` ya total `int` mein nikalna; 120 guna 100000 ghante 12 million hai, aur aise kuch sau overflow kar dete hain.

**State ki baatein uske constant ke andar rakho, aur total chalte chalte rakho.**
