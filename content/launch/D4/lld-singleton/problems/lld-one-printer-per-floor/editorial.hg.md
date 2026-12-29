## Samasya

**Har key ka ek object rakho, pehli baar maangne par banao, aur do keys ko usi object tak jaane do.**

```text
Input         Output
8             notes
add 5 map     1
add 2 notes   1
add 2 bill    2 5
next 2        2
waiting 2
waiting 5
floors
made
```

Floor 5 aur 2 pehli baar maangte hain, isliye do printer bante hain, dono ki apni line. Baad mein maangne par wahi milte hain.

## Samasya samjho

- Map static hai: wo class ka hai. Papers ki line field hai: wo ek printer ki hai.
- Printer sirf `forFloor` banata hai, isliye ginti galat nahi ho sakti.
- Maangne se kuch ban sakta hai. Isiliye `share` pehle jaanchta hai, phir maangta hai.

> **Note:** Ye key wala singleton hai, jise kabhi multiton kehte hain.

## Hal tak pahuncho

### Example 1: gym ke lockers

`share 12 11` floor 11 ka printer banata hai aur 12 ke peeche bhi rakhta hai. `add 12 plan` ke baad `next 11` `plan` deta hai. `share 11 4` mana hota hai, kyunki 11 ke paas printer hai, aur floor 4 bina printer ke rehta hai: `made` 1 hai.

**Kyun ye example?** Do keys, ek object aur ek inkaar chaar kadam mein saare niyam dikha dete hain.

### Brute force

Har floor ke liye ek static field aur ek `if` likho. Tees floors matlab wahi lines tees baar, aur "floor 5 ka printer istemal karo" ki koi jagah nahi.

### Optimal

Key data hai, to use data hi rehne do: floor se printer ka map. Maangne par map mein dekho, aur jagah khaali ho to printer banao. Baantna wahi object doosri key ke neeche rakhna hai, aur kisi printer ko pata nahi chalta. `floors()` nayi list banata hai, isliye maangne wala uske saath jo chahe kare.

```text
  Printer (static side)              Printer objects
  - byFloor                          - home
      2 ------------------------->   - papers (its own line)
      5 ----------------+            + home, add
      9 --------------+ |            + printNext, waiting
                      | |
                      +-+-------->   printer made for floor 5
  + forFloor, share
  + floors, made
```

## Code likho

Ek `Printer` banao, input ke operations kram se us par chalao, aur har jawab print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(1) for a command, O(f log f) for the list hai aur extra space O(f) for f floors hai.

Aam galti: Doosre floor ke liye printer ki copy banana. Baantte waqt dono line sahi lagti hain, aur agle paper se alag ho jaati hain.

**Baantna matlab wahi object do jagah rakhna, do ek jaise object banana nahi.**
