## Samasya

**Files aur folders ko ek tree mein rakho jahan har move ya poora hota hai ya bilkul nahi.**

```text
Input              Output
9                  ok
folder d1 home     ok
folder d2 docs     home/docs/notes
file f1 notes 30   30
move d2 d1         ok
move f1 d2         0
path f1
size d1
move f1 d1
size d2
```

Path sabse bahar wale folder se neeche padha jaata hai. File ko `docs` se nikaalne par dono folders ke size bina kisi extra kaam ke badal jaate hain.

## Samasya samjho

- Node apna folder jaanta hai, aur folder apne nodes. Dono ko hamesha ek hi baat kehni hai.
- Mana hua move kuch nahi badalta, purane folder ka kram bhi nahi.
- Size poochha jaata hai, rakha nahi jaata, kyunki log kabhi bhi badh sakti hai.

> **Note:** Ye Composite pattern hai jisme upar ki taraf bhi link hai. Us link se `path()` aur loop ka check chhote ho jaate hain.

## Hal tak pahuncho

### Example 1: phone ka storage

`photos` mein `trip` hai, aur `trip` mein `goa`. `photos` ko `goa` mein move karna hai, to `goa` se upar chalo: `goa`, `trip`, `photos`. Khud wahi node mil gaya, isliye jawab `loop` hai.

**Kyun ye example?** Ek kadam upar sirf `trip` dikhta hai. Poora raasta chalna padta hai.

### Brute force

`add` aur `remove` de do aur caller par bharosa karo ki dono chalayega. Koi `remove` bhool jaata hai, aur ek file do folders mein pahunch jaati hai. Ya `remove` ho gaya aur `add` mana hua, aur file gayab.

### Optimal

Poora niyam `Node.moveTo` mein rakho, taaki har kism ke node ko mile, program ke `LogFile` ko bhi. Wo pehle teeno sawaal poochta hai aur tabhi dono folders aur apna link badalta hai. `size()` har class khud batati hai; folder jawab jodta hai.

```text
                 Node  <--------------------+
   name, path, moveTo(folder), size (own)   | 0..*
       ^          ^           ^             |
       |          |           |             |
     File       Folder     LogFile (the program's)
                  |                         |
                  +--- holds, names() ------+
```

## Code likho

Ek `Folder` banao, input ke operations kram se us par chalao, aur har jawab print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(d + w) for a move hai aur extra space O(n) hai.

Aam galti: Sirf ye dekhna ki target khud wahi node hai ya nahi. Phir folder apne pote folder mein chala jaata hai, tree ek gola ban jaata hai, aur `size()` kabhi khatam nahi hota.

**Pehle sab kuch poochho, phir sab kuch ek saath badlo.**
