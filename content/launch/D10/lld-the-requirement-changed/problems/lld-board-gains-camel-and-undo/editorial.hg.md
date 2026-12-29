## Samasya

**Board ko anjaane pieces ke liye kholo, aur har move ko ulta hone layak banao.**

```text
Input                      Output
12                         yes
board 4                    yes
place 0 0 white camel      yes
place 0 1 black horse      took
place 3 0 black elephant   e
move 0 0 3 0               .h../..../..../C...
taken white                yes
show                       Ch../..../..../e...
undo                       yes
show                       e
redo                       ok
taken white
move 0 1 2 0
```

Upar wala camel do squares ke upar se koodta hai aur elephant ko leta hai. Undo ko do pieces, baari aur liye gaye pieces ki list wapas laani hai.

## Samasya samjho

- Purana board har kism ke niyam khud rakhta hai, isliye har nayi kism `move` ko phir kholti hai.
- `after` wo piece deta hai jo target par khada hoga. Kood chuka camel naye camel se alag object hai.
- Refuse hua move koi nishaan nahi chhodta, redo mein bhi nahi.

> **Note:** Baari kahin rakhi nahi: moves ki ginti even hai to white.

## Hal tak pahuncho

### Example 1: do camels

White ka camel A koodta hai aur A2 ban jaata hai. Move A aur A2 dono rakhta hai. Undo A ko wapas rakhta hai, aur A ko kisi kood ka pata hi nahi. Redo wahan phir A2 rakhta hai.

**Kyun ye example?** Isse dikhta hai ki piece ke andar kuch theek nahi karna padta.

### Brute force

Camel ke liye ek aur `if`, kood chuke camels ka set, aur har move par grid ki copy. Copy us set ko bhool jaati hai, aur runner ki saans ke liye to koi jagah hi nahi.

### Optimal

Har niyam ko `reaches` ke peeche uski apni class mein le jao. Pieces kabhi badalte nahi. `Move` dono squares, pehle ka piece, baad ka piece aur liya gaya piece rakhta hai, isliye undo aur redo do chhote methods hain kisi bhi piece ke liye, agle saal likhe jaane wale ke liye bhi.

```text
  «interface» Squares <------------ «interface» Piece
     isFree(row, col)    asks       letter, reaches, after
          ^                            ^       ^       ^
          |                            |       |       |
        Board -----------------> Elephant    Camel   Runner
        move, undo, redo  0..*   Horse               (the program's)
          |
          | owns 0..*  (done, undone)
          v
        Move: from, to, piece before, piece after, taken
```

## Code likho

Ek `Board` banao, input ke operations kram se us par chalao, aur har jawab print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(size) for a move, O(1) for undo and redo hai aur extra space O(moves) hai.

Aam galti: Ek `leapt` field jo camel khud par laga leta hai. Tab undo wahi object wapas rakhta hai, jiski kood kharch ho chuki hai.

**Jab objects badalte nahi, to peeche jaana matlab bas purana wapas rakh dena.**
