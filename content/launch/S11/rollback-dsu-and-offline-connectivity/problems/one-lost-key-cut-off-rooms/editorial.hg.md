## Samasya

**Har key ke liye wo rooms gino jo sirf wahi key na hone par seedhi tak nahi pahunch sakte.**

```text
Input     Output
4 3 2 1   3 2
1
1 2 1
2 3 2
3 4 0
```

Bina taale wala door 3-4 hamesha juda hai. Key 1 ke bina room 1 ka door band hai, to teen rooms stranded hain. Key 2 ke bina room 2, room 1 tak pahunchta hai, par rooms 3 aur 4 nahi.

## Samasya samjho

- `c = 0` wala door saare `k` cases me chalta hai.
- Har case me sirf ek key hat-ti hai, pehle wali nahi.
- Stranded room ek hi baar gina jaata hai, group kitna bhi bada ho.

> **Note:** `k` cases ke lagbhag saare doors common hain. Maksad hai common doors ko ek hi baar jodna.

## Hal tak pahuncho

### Example 1: chaar rooms ki line

Rooms 1-2-3-4 ek line me, seedhi room 1 me, keys baayen se daayen 1, 2, 3. Keys 1 aur 2 solve karte waqt key 3 ka door ek baar juda. Phir key 1 ka jawab key 2 ka door jod kar, aur key 2 ka jawab key 1 ka door jod kar. Jawab 3 aur 2 hain.

**Kyun ye example?** Isse baantna dikhta hai: ek union dono keys ke kaam aata hai.

### Brute force

Har key ke liye building me ek search. 30000 keys aur 65000 rooms aur doors ke saath ye karib 2 billion steps hai.

### Optimal

Keys ki range `[low, high]` ye maan kar solve karo ki range ke bahar wali keys ke saare doors jude hain. Left half ke liye right half ke doors jodo aur recursion karo; phir undo karo aur ulti taraf bhi wahi karo. Har door har level par ek baar judta hai, karib 15 baar. Undo ke liye path compress mat karo, hamesha chhote group ko bade ke neeche lagao, aur child, purana seedhi flag aur purana counter save karo. Seedhi wale groups ke rooms ka counter tabhi badalta hai jab flag wala aur bina flag wala group judte hain. Ek key par jawab `n` minus counter hai.

## Code likho

Input padho, `strandedRooms` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:one-lost-key-cut-off-rooms-run]]

Time complexity O((n + m log k) log n) hai aur extra space O(n + m) hai.

Aam galti: parents undo karna par flag ya counter nahi. Tab baad wali keys ko hataye hue doors dikhte hain.

**Jin jawabon me har baar ek cheez bahar ho, wo aadha-aadha karke kaam baant sakte hain.**
