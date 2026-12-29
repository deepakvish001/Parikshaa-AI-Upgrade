## Samasya

**Document ke saare versions farq ke roop mein rakho, aur phir bhi kisi ko bhi dikha, khol ya drop kar sako.**

```text
Input               Output
9                   1
write intro hello   2
write body old      body:new
commit              3
write body new      body:old intro:hello
commit              body:new intro:hello
stored 2
size
rebuild 1
now
```

Pehla commit do changes rakhta hai, doosra ek. Version 1 banane ke liye sirf pehli list lagti hai.

## Samasya samjho

- Vault mein version koi document nahi hai. Wo ek list hai jiska matlab usse pehle ki saari lists ke baad hi banta hai.
- Working copy `History` ki hai; baaki sab vault se padhna hai, kyunki program naya `History` shuru kar sakta hai.
- Farq do documents ke beech nikalta hai, `write` ki calls se jama nahi hota.

> **Note:** Ye delta ke roop mein rakha memento hai: rakhne mein chhota, aur kharcha banane ke waqt.

## Hal tak pahuncho

### Example 1: ek section, teen versions

Version 1 mein `a:x`, version 2 mein `a:y`, version 3 mein phir `a:x`. Version 2 drop karo. Usse pehle ka document `a:x` hai, aur version 3 bhi `a:x` hai, isliye version 3 ki list khaali hai aur wo phir bhi sahi banta hai.

**Kyun ye example?** Dono lists ko jodne se do aise changes reh jaate jo milkar kuch nahi karte.

### Brute force

Har baar poora document rakho. Ye sabse simple history hai, aur chhote documents ke liye theek bhi, par sau sections mein ek naya word sau texts rakhwata hai.

### Optimal

Do helpers likho: `at(version)` vault ki lists ko lagata hai, `difference(old, new)` batata hai kya badla. Phir `commit` sabse naye version se farq hai, `goTo` `at` hai, aur `drop` pehle wale aur baad wale version ke beech ka farq hai.

```text
   History  --------------------->  «interface»
   working copy                       Vault
   write, erase, now                put, get
   commit, rebuild                  remove, versions
   goTo, drop                          ^
     |                                 |
     | makes and replays          the program's vault
     v                                 |
   Change  <---------------------------+
   section, text     0..* for each version
   ("" = erased)
```

## Code likho

Ek `History` banao, input ke operations kram se us par chalao, aur har jawab print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(c) to rebuild from c stored changes, plus sorting the sections hai aur extra space O(c) hai.

Aam galti: Commit ko us version se milana jis par tum aakhri baar gaye the. Nayi list sabse naye version ke upar lagti hai, isliye farq usi se hona chahiye.

**Farq tabhi sahi hai jab uske saath wo document ho jisse wo nikala gaya.**
