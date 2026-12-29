## Samasya

**Seller chalte chalte apni factory badle, aur khula order saath le jaaye.**

```text
Input        Output
8            yes
want chair   yes
want table   wood-chair wood-table
order        yes
steel 10     no
want bed     steel-chair steel-table
order        2250
total        2250
close
```

Change ke baad dono pieces steel ke hain: 630 aur 1620 milkar 2250. `bed` koi piece nahi hai, isliye kuch nahi judta.

## Samasya samjho

- `Collection` poori family banata hai. Seller ek rakhta hai aur use doosra diya ja sakta hai.
- Pieces nateeja hain. Customer ne jo maanga wo kinds ki list hai, aur family badalne par bhi wahi rehti hai.
- Change ya to poora hota hai ya bilkul nahi: kisi bhi pal wood ki chair ke saath cane ka sofa nahi dikhta.

> **Note:** Factory bahar se aati hai, constructor aur `changeTo` se. Isiliye use badla ja sakta hai.

## Hal tak pahuncho

### Example 1: chaar logon ka parivaar jo mann badalta hai

Unhe wood mein 2 chairs chahiye, 1800 rupaye. Bina discount ke steel mein 700 aur 700, matlab 1400. Jis collection mein chair nahi hai wo mana ho jaata hai, aur total ab bhi 1400 hai.

**Kyun ye example?** Ek change hota hai aur ek nahi, aur dono baar order poora rehta hai.

### Brute force

Wood ya steel shabd rakho aur labels aur daam `if` se nikalo. Task ke 2 collections par ye chalta hai. Program ka collection apne pieces par number lagata hai, aur seller ka koi `if` ye nahi jaan sakta.

### Optimal

`_make` likho, ek method jo kind ko collection ki sahi call mein badalta hai. `want` use abhi wale collection ke saath istemal karta hai, `changeTo` naye ke saath, ek nayi list mein. Aakhri piece ke baad hi list aur collection saath mein lagte hain. Band order apne labels waise hi rakhta hai.

```text
  Seller ---- present ----> «interface» Collection
  want, changeTo             makeChair, makeTable, makeSofa
  order, total                  ^          ^          ^
  close, closed                 |          |          |
     |                     Wood-      Steel-      the program's
     | 0..*                Collection Collection  own collection
     v                          |          |          |
  «interface» Piece <-----------+----------+----------+  makes
  label, price
```

## Code likho

Ek `Seller` banao, input ke operations kram se us par chalao, aur har jawab print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(p) for a change, an order of p pieces hai aur extra space O(p) hai.

Aam galti: Purani list mein pieces ek ek karke badalna. Teesra piece na mile to pehle do doosri family ke ho chuke hain, aur order mix hai.

**Nayi state purani ke bagal mein banao, aur poori hone par hi badlo.**
