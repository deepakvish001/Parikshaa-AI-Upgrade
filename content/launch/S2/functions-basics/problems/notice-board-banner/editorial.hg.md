## Samasya

**Chaudai `w` aur oonchai `h` wale har box ke liye `#` ka ek frame print karo, andar `.`: upar aur neeche poori rows, beech me hollow rows. Ise teen void functions se banao: `printFullRow`, `printHollowRow` aur `printBox`.**

```text
Input          Output
2              #####
5 4            #...#
1 3            #...#
               #####
               #
               #
               #
```

Pehla box 5 chauda aur 4 ooncha hai: ek poori row, 2 hollow rows jinme har ek me 3 dots, aur ek poori row. Doosra box sirf 1 chauda hai, isliye uski 3 lines me se har line ek akela `#` hai.

## Samasya samjho

Turant code par mat koodo. Agar pehle ek system se samasya samjhoge, to baad me galti kam hogi.

> **Note:** Interview me code likhne se pehle apne sawaal poochho. Pattern wale problems me sawaal **sabse chhote sizes** ke baare me hote hain, kyunki wahin wo tasveer tootti hai jo kaagaz par sahi lagti hai.

Chalo statement ko uske **key hisson** me todte hain:

- Hume `t` **boxes** milte hain, har ek ki ek chaudai `w` aur ek oonchai `h`.
- Ek box **theek `h` lines** ka hai, aur har line **theek `w` characters** ki.
- **Upar aur neeche ki rows** `#` se **poori bhari** hain.
- Inke **beech** ki har row **hollow** hai: `#`, dots, `#`.
- Boxes **ek ke baad ek** aate hain, koi khaali line nahi.
- Samasya **teen functions** maangti hai, sab void. Har ek print karta hai, koi value return nahi karta.

Koi logic likhne se pehle, chalo code ka dhaancha likh lete hain:

```cpp
void printFullRow(int w) {
    // print w '#' and a new line
}

void printHollowRow(int w) {
    // print '#', w - 2 dots, '#' and a new line
}

void printBox(int w, int h) {
    // full row, hollow rows, full row
}
```

Andar ka code abhi nahi pata. Par ye pata hai ki `printBox` boss hai, aur wo har line ek helper ko saunp deta hai.

### Sizes ke baare me sawaal

- Kya `w` 1 ho sakta hai? **Haan**. Tab line me sirf ek `#` ki jagah hai.
- Kya `h` 1 ho sakta hai? **Haan**. Tab upar wali row aur neeche wali row ek hi row hai.
- Kya `h` 2 ho sakta hai? **Haan**. Tab hollow row ki jagah hi nahi bachti.
- Kitne bade ho sakte hain? **Dono 40 tak.**

> **Note:** Ye sawaal bahut chhote lagte hain, par har ek code badal deta hai. Jo hal inhe nazarandaaz karta hai wo bade boxes pass kar leta hai aur chhote boxes par fail hota hai.

### Output ke baare me sawaal

- Kahin bhi koi space nahi aur koi khaali line nahi.
- Hollow row me dots ki ginti `w - 2` hai, kabhi negative nahi.

Ab input aur output samajh aa gaye. Chalo hal dhoondhte hain.

## Hal tak pahuncho

Pehle kuch examples dekhte hain.

```text
4 3   ->  ####
          #..#
          ####
```

**Kyun ye example?** Ye sabse aasan box hai jisme teeno hisse hain: upar ki row, ek hollow row aur neeche ki row.

```text
3 1   ->  ###
```

**Kyun ye example?** Oonchai 1 hai. Alag se koi neeche wali row nahi hai, to jo hal hamesha neeche wali row print karta hai wo `###` do baar print karega.

```text
1 3   ->  #
          #
          #
```

**Kyun ye example?** Chaudai 1 hai. Hollow row ek `#` honi chahiye, par "deewar, dots, deewar" do deewarein deta hai: `##`.

Haath se chalane ke liye hum sample ka pehla box, `5 4`, lenge. Ye itna chhota hai ki dimaag me aa jaaye, aur isme do hollow rows hain, to beech wala loop ek se zyada baar chalta dikhega.

Kuch observations:

- Box me sirf **do tarah ki lines** hain: poori aur hollow. Isiliye hume theek do helpers chahiye.
- Oonchai `h` wale box me **1** upar ki row, **`h - 2`** hollow rows aur **1** neeche ki row hoti hai, jab tak `h ≥ 2` ho.
- Jab `h = 1` ho, to `h - 2` negative hai, to koi hollow row nahi, aur neeche wali row chhodni padegi.

### Brute force

Sabse seedha idea: **har cell** ko alag se dekho. Row `r` aur column `c` (0 se ginti) wala cell agar kinaare par hai to `#`, warna `.`:

```python
for r in range(h):
    line = ""
    for c in range(w):
        if r == 0 or r == h - 1 or c == 0 or c == w - 1:
            line += "#"
        else:
            line += "."
    print(line)
```

Ye har size ke liye sahi hai, `1 1` ke liye bhi, kyunki kinaare wala test unhe khud sambhaal leta hai. Par ye har cell par chaar sawaal poochhta hai, aur box ki shakal chhupa deta hai. Samasya chahti hai ki hum **kaam ko functions me todna** seekhein, to chalo wahi karte hain.

### Optimal

Chalo har tarah ki line ke liye ek helper likhte hain. Python me `"#" * w` `#` ko theek `w` baar dohraata hai; C++ ya Java me ye ek chhota `for` loop hai jo `#` ko `w` baar print karta hai.

```python
def print_full_row(w):
    print("#" * w)


def print_hollow_row(w):
    if w == 1:
        print("#")
    else:
        print("#" + "." * (w - 2) + "#")
```

Ab boss. Ye upar ki row print karta hai, phir `2` se `h - 1` number wali beech ki rows, phir neeche wali row, sirf agar wo ho:

```python
def print_box(w, h):
    print_full_row(w)
    for row in range(2, h):
        print_hollow_row(w)
    if h >= 2:
        print_full_row(w)
```

Chalo `5 4` par haath se chalate hain, pehli line se shuru karke:

- `print_full_row(5)` `#####` print karta hai.
- `row = 2`: `print_hollow_row(5)` `#`, `5 - 2 = 3` dots, `#` print karta hai: `#...#`.
- `row = 3`: phir wahi, `#...#`.
- `row = 4`, `h = 4` se chhota nahi hai, to loop ruk jaata hai.
- Kya `4 >= 2`? Haan, to `print_full_row(5)` `#####` print karta hai.

Ye 4 lines hain, har ek me 5 characters, jo sahi hai.

> **Note:** Kisi pattern par bharosa karne se pehle lines gino: `1 + (h - 2) + 1 = h`. Agar tumhari ginti `h + 1` ya `h - 1` aaye, to kisi loop ki seema ek se galat hai.

Ek galat raasta jo dekhna chahiye: bahut log pehla version aisa likhte hain, "poori row print karo, hollow rows print karo, poori row print karo", bina kisi `if` ke. `5 4` par ye ekdum sahi lagta hai. `3 1` par ye `###` do baar print karta hai. **Seekh: jab upar aur neeche ek hi cheez ho sakti ho, to use ek baar print karo. Pattern ka size 1 wala case hamesha haath se aazmao.**

## Code likho

Agar examples aur plan ho gaye, to ye hissa aasan hai. Likhne se pehle kuch sanity checks:

- Kya `printFullRow` theek `w` characters aur phir new line print karta hai? Haan.
- Kya `printHollowRow` `w = 1` par ek `#`, aur `w = 2` par `##` print karta hai? Haan.
- Kya beech wala loop `h - 2` baar chalta hai, aur `h` 1 ya 2 hone par zero baar? Haan, `2` se `h - 1` tak.
- Kya neeche wali row sirf `h ≥ 2` par print hoti hai? Haan.
- Boxes ke beech koi khaali line nahi? Haan, `main` bas `printBox` ko dobara bulata hai.

[[code-tabs]]

Dekho ye hissa kitna chhota hai. Asli kaam sochne me tha.

## Jaancho aur seekho

Chalo pehle sample par code ko kadam-kadam chalte dekhte hain: `printBox` kaunsa helper bulata hai, aur kaunsi line aati hai.

[[visual:banner-dry-run]]

### Time complexity kya hai?

Ek box `w · h` characters print karta hai aur har ek `O(1)` leta hai, to ek box `O(w · h)` hai. Saare boxes milakar time complexity print hue kul characters jitni hai, zyada se zyada `300 · 40 · 40 = 480000`. Isse behtar nahi ho sakta, kyunki har character print hona hi hai.

### Space complexity kya hai?

`O(1)` extra, ya `O(w)` agar line ko print karne se pehle banaate ho.

### Dilchasp observations

- Brute force aur optimal utna hi kaam karte hain. Yahan jeet speed ki nahi, **saaf code** ki hai: har function ka ek kaam hai, aur hollow row ka bug sirf `printHollowRow` me ho sakta hai.
- Brute force ka kinaare wala test `r == 0 or r == h - 1` `h = 1` ko khud sambhaal leta hai, kyunki tab row `0` hi row `h - 1` hai. Helper wale version ko jaanchne ke liye ye achha auzaar hai.
- Kai pattern problems aasan ho jaate hain jab tum poochho "kitni tarah ki lines hain?".

### Aam galtiyan

- `h = 1` par neeche wali row print karna, to box me 2 lines aa jaati hain.
- `w = 1` par hollow row me `##` print karna.
- Beech wala loop `h - 2` ki jagah `h - 1` ya `h` baar chalana.
- Boxes ke beech khaali line, ya characters ke beech space print karna.

### Edge cases jo hamare tests jaanchte hain

Chaudai 1 aur oonchai 1, 2, 5 aur 40, oonchai 1, 2 aur 3, chaudai 2 (koi dot nahi), sabse bada box `40 40`, ek ke baad ek kai boxes, aur 300 boxes wale inputs.

### Interview follow-ups

- "Har taraf alag letter wala hollow box print karo." Character ko helper me doosre parameter ki tarah bhejo.
- "Beech me cross wala box print karo." Teesri tarah ki line, aur teesra helper jodo.

**Reflection naye idea ko purane se jodta hai: stage S1 ke patterns wale nested loops abhi bhi yahin hain, par ab har loop ek function me rehta hai jiska naam batata hai ki wo kya print karta hai.**
