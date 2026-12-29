## Samasya

**Sections aur paragraphs ka aisa tree rakho jiske number har badlav ke baad sahi hain.**

```text
Input               Output
9                   yes
section intro -     yes
section plan -      yes
para why plan       yes
section cost plan   yes
section team -      1:intro 2:plan 2p1:why 2.1:cost 3:team
outline             yes
move team plan 2    2.2
number team         2p1
number why
```

Outline mein `2p1`, `2.1` se pehle aata hai, kyunki paragraphs pehle aate hain. Move ke baad `team`, `plan` ka doosra section hai aur uska number `2.2` hai.

## Samasya samjho

- Section apne andar ke parts ka maalik hai: wo move ho ya jaaye, to wo bhi saath jaate hain.
- Sections aur paragraphs alag gine jaate hain, isliye har section ki do lists hain.
- Mana kiya `move` koi nishaan na chhode. Saari jaanch pehle badlav se pehle hoti hai.

> **Note:** Number section ka apna gun nahi hai. Wo batata hai ki section kahan khada hai.

## Hal tak pahuncho

### Example 1: ek chhoti report

Upar `x` aur `y` hain, aur `y` mein `z` hai, isliye `z` `2.1` hai. Hum `y` ko jagah 1 par le jaate hain. `z` ko koi nahi chhoota, aur ab uska jawab `1.1` hai.

**Kyun ye example?** Jis part ka number badla, wo wahi part nahi hai jo move hua.

### Brute force

Number text mein rakho aur har badlav ke baad sab phir se likho. Kabhi na bhoolo to chalta hai, par har naye method ko bhi ye yaad rakhna padega.

### Optimal

Har part apne `parent` ko jaanta hai. Section ka jawab hai parent ka number, dot aur apni jagah; paragraph ka jawab hai parent ka number, `p` aur apni jagah. `home_in` batata hai ki us tarah ka part kis list mein rehta hai, isliye `add`, `move` aur `remove` ko tarah par `if` nahi chahiye. `move` ki aakhri jaanch ke liye target se upar tak chadho: move hone wala section mile to mana karo.

```text
   Document <*>----> Section (the top, without a number)
   parts by name        |
                        |   Part: name, parent, number()
                        |     ^            ^
   Section <*>----> Section   |            |
           <*>----> Paragraph-+    Section-+

   number of a section   = number of its parent + "." + place
   number of a paragraph = number of its parent + "p" + place
```

## Code likho

Ek `Document` banao, input ke operations kram se us par chalao, aur har jawab print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(n) for a question hai aur extra space O(n) hai.

Aam galti: `place` tab ginna jab part list mein hi khada hai. Tab ek hi section ke andar neeche ka move ek jagah pehle ruk jaata hai.

**Jo structure khud batata hai, use alag se mat rakho.**
