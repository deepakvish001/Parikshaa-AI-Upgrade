## Samasya

**Folders ke tree ke gaane ek ke baad ek do, aur har hissa tabhi kholo jab uski baari aaye.**

```text
Input              Output
9                  yes
song lib raag      raag sur taal dhun none
folder lib old
song old sur
folder old older
song older taal
song lib dhun
walk w lib
more w
next w 5
```

Walk `raag` deta hai, `sur` ke liye `old` mein jaata hai, `taal` ke liye `older` mein, `dhun` ke liye bahar aata hai, aur phir kuch nahi bachta.

## Samasya samjho

- Gaana aur folder ek hi vaada nibhate hain: `walk()`. Yahi composite pattern hai, aur isse folder kuch bhi rakh sakta hai.
- Walk ek alag object hai, isliye ek folder par kai walks chal sakte hain.
- Entry khaali bhi nikal sakti hai, aur ye kholne ke baad hi pata chalta hai. Isliye `hasNext()` ko loop chahiye, ek `if` nahi.

> **Note:** Lazy ka matlab hai ki kaam tab hota hai jab koi maange, tab nahi jab wo mumkin ho.

## Hal tak pahuncho

### Example 1: ek gaana aur do door ke folders

Library mein gaana a hai, ek door ka folder bina gaanon ke, aur ek door ka folder jisme b hai. `next()` a deta hai aur kuch nahi kholta. Agla `hasNext()` pehla door ka folder kholta hai, kuch nahi milta, doosra kholta hai aur haan kehta hai. Phir `next()` b deta hai.

**Kyun ye example?** Isse wahi do pal dikhte hain jo zaroori hain: jab entry khatam ho, aur jab wo shuru se khaali thi.

### Brute force

Walk shuru hote hi saare naam list mein jama karo. Chhota hai aur kram sahi hai. Par 1000 gaanon ka door ka folder ant tak padha jaata hai, us sunne wale ke liye jo ek gaana sunta hai.

### Optimal

`FolderWalk` ke paas jagah aur abhi ka walk hai. Jab tak us walk mein gaana nahi, wo apni jagah wali entry kholta hai, ya entry na bache to ruk jaata hai. `next()` pehle `hasNext()` poochta hai aur phir abhi ke walk se leta hai. Entry folder ho to uska walk ek level neeche yahi karta hai, isliye khule walks gaane tak ka raasta bante hain.

```text
      «interface» Entry  -- walk() -->  «interface» SongWalk
        ^      ^      ^                   hasNext, next
        |      |      |                      ^        ^
      Song  Folder  Remote                   |        |
               |    (the program's)     OneSongWalk  FolderWalk
               | 0..*                                 place
               v                                      current walk
             Entry                                       |
                                                         v
                                                      SongWalk
```

## Code likho

Ek `Folder` banao, input ke operations kram se us par chalao, aur har jawab print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(d^2) for a song d folders deep, plus the entries passed over hai aur extra space O(d) for a walk hai.

Aam galti: Ek entry ke aakhri gaane ke turant baad agli entry khol dena, taiyaar rehne ke liye. Naam wahi aate hain, par jo sunne wala wahin rukta hai uske liye ek folder bekaar khula.

**Jahan ho wahan tak ka raasta rakho, jahan ja sakte ho uski copy nahi.**
