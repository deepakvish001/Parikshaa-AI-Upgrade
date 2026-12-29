## Samasya

**Program ko playlist par teen tareeke se chalne do, bina list dikhaye.**

```text
Input             Output
7                 raag sur rimjhim
add raag 5        raag rimjhim
add sur 3         raag rimjhim
add rimjhim 6     rimjhim sur raag
walk forward
walk long 5
take 2 letter r
walk backward
```

Aage se teeno gaane milte hain. `raag` aur `rimjhim` kam se kam 5 minute ke hain aur `r` se bhi shuru hote hain. Ulta walk `rimjhim` se shuru hota hai.

## Samasya samjho

- Gaane playlist ke hain; walk ke paas sirf apni jagah hai.
- `hasNext()` ek sawaal hai. Do baar poochhne par bhi walk usi gaane ke saamne khada rehna chahiye.
- Filter ek method wala object hai, isliye playlist ko jaanna nahi padta ki kya chhaanta ja raha hai.

> **Note:** Isi ko iterator pattern kehte hain: collection mein chalne ka tareeka khud ek object hai.

## Hal tak pahuncho

### Example 1: shaam ki chhoti playlist

2, 7 aur 1 minute ke gaane lo aur kam se kam 5 maango. Pehla `hasNext()` 2 ko chhod kar 7 par rukta hai. Doosra wahin rehta hai. `next()` 7 wala deta hai. Phir `hasNext()` 1 ko chhod kar ant tak pahunchta hai aur false deta hai.

**Kyun ye example?** Isse dikhta hai ki walk ko aage kyun dekhna hai: 7 ke baad gaana hai, par dene layak nahi.

### Brute force

Har tarah ke walk ke liye nayi list lautao. Jawab sahi hain, par har call 300 tak gaane copy karta hai, chahe sirf pehla chahiye ho.

### Optimal

Ek hi class teeno walks sambhalti hai: shuruaat, 1 ya -1 ka kadam aur filter. Aage aur peeche wale walk aisa filter lete hain jo sab accept karta hai. `hasNext()` bekaar gaanon ke aage nikalta hai, aur `next()` pehle use hi call karta hai. Playlist sirf teen values chunti hai, isliye naye tareeke ke liye walk nahi badalta.

```text
   Playlist ----- makes -----> «interface» SongWalk
   add, forward,                 hasNext, next
   backward, matching                  ^
        |                              |
        | 0..*                    PlaylistWalk
        v                        place, step, filter
      Song                             |
   name, minutes                       v
        ^                      «interface» SongFilter
        +------ looks at ------  accepts(song)
                                       ^
                      AtLeast, StartsWith (the program's)
```

## Code likho

Ek `Playlist` banao, input ke operations kram se us par chalao, aur har jawab print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(1) for a step, O(n) for a whole walk hai aur extra space O(1) for a walk hai.

Aam galti: Ulta chalne ke liye playlist ki list par `reverse()` chala dena. Pehla walk sahi dikhta hai, aur uske baad ka har walk ulta ho jaata hai.

**Gaane list ke paas rehne do, aur jagah har walk ke paas.**
