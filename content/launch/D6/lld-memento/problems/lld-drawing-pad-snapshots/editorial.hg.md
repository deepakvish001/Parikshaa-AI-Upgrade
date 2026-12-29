## Samasya

**Pad apni state sambhaalne ke liye de sake, par kisi ko dikhaye nahi.**

```text
Input            Output
6                sun:red kite:blue
draw sun red     sky yes
save sky         sun:red
draw kite blue
show
restore sky
show
```

`sky` mein ek hi shape hai. Kite baad mein bana, isliye restore use hata deta hai.

## Samasya samjho

- Program sirf rakhne wala hai: wo snapshots ko title se rakhta hai aur use nahi jaanna ki picture kis cheez se bani hai.
- Snapshot sirf pad banata hai aur sirf wahi use kholta hai.
- Snapshot ek ruka hua pal hai. Pad par kuch bhi ho, us tak nahi pahunchna chahiye.

> **Note:** Ise memento pattern kehte hain: khud ko save karne wala pad, ek sealed snapshot, aur bahar ek rakhne wala.

## Hal tak pahuncho

### Example 1: ek hut jo do baar paint hua

Green hut banao aur `m` save karo. Use blue karo, `m` restore karo: green. Ab pink karo, `m` phir restore karo: ab bhi green. Pehla recolor `save` wali copy ko test karta hai, doosra `restore` wali copy ko.

**Kyun ye example?** Zyadatar galat pad pehla aadha paas karte hain aur doosre mein fail hote hain.

### Brute force

Program shapes ki list khud padhe aur baad mein wapas rakhe. Phir rakhne wala is par tika hai ki shapes kaise rakhe hain. Kal pad mein background aaya to har rakhne wale ko badalna padega.

### Optimal

Ek chhoti class likho jo `Snapshot` implement kare aur banane wala pad, title aur copy kiye shapes rakhe. `save` shapes ko copy karke andar rakhta hai, `restore` banane wale ko check karke copy bahar laata hai. Rakhne wale ko sirf `title()` dikhta hai, isliye pad apna andar aaram se badal sakta hai.

```text
  the program                    «interface»
  keeps snapshots  ----------->   Snapshot
  by title               0..*     title()
       |                          ^      ^
       | save, restore            |      |
       v                          |      |
      Pad  - - - makes, opens - Sealed  Blank (the program's)
  draw, recolor                  owner pad
  picture                        copied shapes
```

## Code likho

Ek `Pad` banao, input ke operations kram se us par chalao, aur har jawab print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(n) to save or restore n shapes hai aur extra space O(n) for a snapshot hai.

Aam galti: Sirf list copy karna. Nayi list mein wahi purane shape objects hain, aur `recolor` unhe dono jagah badal deta hai. Shapes bhi copy karo, ya shape ko kabhi mat badlo aur uski jagah naya rakho.

**Snapshot tabhi safe hai jab andar jaate waqt bhi copy ho aur bahar aate waqt bhi.**
