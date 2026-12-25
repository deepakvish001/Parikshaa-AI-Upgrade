## Samasya

**Har design ke liye wo jagah gino jo ek andar wala bead nikaalne par design ban jaati hain.**

```text
Input        Output
cabacbabca   2
2            2
cabc
aca
```

`cabc` ke liye jagah `cabac` aur `cbabc` hain, dust `a` aur `b` ke saath. `aca` ke liye `acba` aur `abca`, dono me dust `b` hai.

## Samasya samjho

- Dust bead ke dono taraf design ka kam se kam ek bead hota hai.
- Jis dust bead ka type padosi jaisa hai use kai tareekon se nikaal sakte hain, par jagah ek baar gini jaati hai.
- Exact copy ke aakhir me ek extra bead apne aap dusty copy nahi banata.

> **Note:** Ek hi design kai baar poocha ja sakta hai, aur har jawab zyada se zyada `|s|` hai.

## Hal tak pahuncho

### Example 1: do achhe splits wali ek jagah

Strand `aabb` aur design `abb` lo. Poora strand akeli jagah hai. Bead 2 nikaalne par `abb` milta hai, to `j = 1` achha hai. Bead 3 nikaalne par `aab` milta hai, to `j = 2` nahi. Design `aab` ke liye ulta hai. Ab `aaab` aur `aab` lo: `j = 1` aur `j = 2` dono achhe hain, aur ek pair ghatta hai: 2 - 1 = 1.

**Kyun ye example?** Aakhri case wahi hai jise splits ka seedha sum do baar ginta hai.

### Brute force

Har design ko har jagah se milao. Bahut saare chhote designs hi 2 billion comparisons le lete hain.

### Optimal

Design ko `j` beads ke baad todo. Pehla hissa dust ke theek pehle khatam ho aur doosra theek baad shuru ho. Strand ke saare prefixes ko ulte text se aur saare suffixes ko text se sort karo. Dono hisse wahan ranges hain, to split ek rectangle hai, aur strand ki har position ek point. Ek jagah ke achhe splits lagataar hote hain. To splits gino aur padosi pairs ghatao. Splits `j` aur `j + 1` dono theek tab achhe hain jab pehle `j + 1` beads ke seedhe baad design ka bead `j + 1` se aage ka hissa aaye. Ye points ke doosre set par ek rectangle hai.

## Code likho

Input padho, `dustPlaces` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:one-dust-bead-inside-run]]

Time complexity O((|s| + total) log |s|) hai aur extra space O(|s| + total) hai.

Aam galti: barabar design beads ke beech ke splits chhodna. Doosre type ka dust theek wahin baith sakta hai.

**Lagataar achhe choices ko ek baar ginne ke liye choices minus padosi pairs karo.**
