## Samasya

**Kai playlists ko wahi songs share karne do, bina unke maalik bane.**

```text
Input           Output
10              380
song tara 200   1
song megh 180   unknown
list road
add road tara
add road megh
length road
play tara
plays tara
drop road
length road
```

Length 200 aur 180 ko jodti hai. Ek seedha play ginti ko 1 karta hai, aur delete hui playlist program ke liye unknown hai.

## Samasya samjho

- Songs library banati hai. Playlist ko wo sirf milte hain.
- Wahi object kai playlists par ho sakta hai, ek par do baar bhi.
- Kitni baar baja, ye song ki baat hai, isliye song hi use rakhta hai.

> **Note:** Yahi aggregation hai: ek whole jiske paas parts hain, aur parts uske bina bhi jee sakte hain.

## Hal tak pahuncho

### Example 1: school radio ka ek subah wala song

Song 60 seconds ka hai aur `mon` aur `tue` lists par hai. `mon` bajane se ginti 1 hoti hai. `mon` delete ho jaati hai. `tue` bajane se ginti 2 hoti hai, kyunki `tue` ke paas wahi object hai.

**Kyun ye example?** Ginti do lists par badhti hai, aur unme se ek ja chuki hai.

### Brute force

`add` ke andar title aur seconds ki copy se naya song banao. Saari lengths sahi hain. Par har copy ki ginti apni hai, aur wo apni playlist ke saath gayab ho jaati hai.

### Optimal

Mile hue objects ki list rakho, aur kuch nahi. `length()` har song se uske seconds poochta hai, `playAll()` har song ko bajne ko kehta hai. `Playlist` chhoti rehti hai, kyunki ginti ke baare mein wo kuch nahi jaanti. Delete karne mein alag kaam nahi: sirf list jaati hai.

```text
  Library (the program's) ------------+
                                      | keeps
                                      v 0..*
  Playlist <>--------------------->  Song
  add, length, playAll      0..*     title, seconds
                                     play, plays

  <> aggregation: a playlist has songs,
     but does not make or end them
```

## Code likho

Ek `Playlist` banao, input ke operations kram se us par chalao, aur har jawab print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(s) for a call hai aur extra space O(s) for each playlist hai.

Aam galti: `Playlist` ke andar naya `Song` banana, ya plays playlist mein rakhna. Tab ek song ke kai sach hain, aur kisi ko nahi pata kaunsa sahi hai.

**Jo mila use pakdo, uski copy mat banao, aur uski life khatam mat karo.**
