## Samasya

**Tumhe `n` poore numbers milte hain, kuch negative bhi. Sabko ek line me print karo, comma aur space se jodkar, aur aakhri number ke baad kuch nahi. Function `joinWithCommas(values)` likho jo ye line lautaye.**

```text
Input                Output
5                    120, -45, 0, 300, -7
120 -45 0 300 -7
```

Paanch numbers hain, to unke beech chaar gaps hain. Har gap me `, ` aata hai. Line theek `-7` ke baad khatam hoti hai.

## Samasya samjho

Turant code par mat koodo. Agar pehle ek system se samasya samjhoge, to baad me galti kam hogi.

> **Note:** Interview me code likhne se pehle apne sawaal poochho. Yahan sawaal output ke exact characters ke baare me hain, aur ek galat character poora jawab galat kar deta hai.

Chalo statement ko uske **key hisson** me todte hain:

- Hume `n` milta hai, phir **ek line me `n` numbers**.
- Hum **ek line** print karte hain: numbers **usi kram me**.
- Do numbers ke beech **theek do characters: pehle comma, phir space**.
- **Aakhri number ke baad kuch nahi aata.** Yahi zaroori hissa hai.

Koi logic likhne se pehle, chalo code ka dhaancha likh lete hain jise hum bharenge:

```cpp
string joinWithCommas(const vector<int>& values) {
    // return the values joined by ", "
}
```

Hume pata hai andar kya jaata hai (numbers ki list) aur bahar kya aata hai (ek string). Andar ka code abhi nahi pata.

### Numbers ke baare me sawaal

- Kya number negative ho sakta hai? **Haan**. Loss negative hota hai, jaise `-45`.
- Kya number zero ho sakta hai? **Haan**.
- Kitne numbers? **1 se 100000.**
- Kitne bade? **-100000 se 100000 tak.** Ye `int` me aa jaata hai.

### Output ke baare me sawaal

- Line kitni lambi ho sakti hai? **Lagbhag 900000 characters tak.** Ye lambi hai, isliye hum ise kaise banate hain wo maayne rakhta hai.
- Agar `n` 1 ho to? **To koi gap nahi**, aur hum sirf number print karte hain.

> **Note:** "Output kitna lamba ho sakta hai?" asli sawaal hai. Chhota output kisi bhi tareeke se ban jaata hai. Lambe output ke liye string ko tezi se badhane ka tareeka chahiye, aur yahi is chapter ki seekh hai.

## Hal tak pahuncho

Pehle kuch examples dekhte hain.

```text
3 7 9        ->  3, 7, 9
```

**Kyun ye example?** Ye sabse aasan case hai: chhote positive numbers. Dikhta hai ki 3 numbers me 2 separators aate hain.

```text
-5 0 -100000 ->  -5, 0, -100000
```

**Kyun ye example?** Isme negative aur zero hain. Minus sign number ke text ka hissa hai, isliye space minus sign se pehle aata hai: `, -5`.

```text
42           ->  42
```

**Kyun ye example?** Sirf ek number, to koi separator nahi. Jo code hamesha separator jodta hai wo yahan fail hota hai.

Kuch observations:

- **Separators ki ginti `n - 1` hai**, values se ek kam.
- Separator do values ke **beech** ka hai. To hum use **pehli ko chhodkar** har value ke saath jod sakte hain.
- Har number text banta hai: C++ me `to_string`, Java me `int` ka `append`, Python me `str`.

### Brute force

Bahut log pehle ye sochte hain: har number jodo aur uske baad `, `. Aakhir me aakhri do characters kaat do.

```python
r = ""
for x in values:
    r += str(x) + ", "
r = r[:-2]
```

Ye `n >= 1` ke liye sahi hai. Par kaatna bhoolna aasan hai, aur kaatna khud string ki ek aur copy banata hai. Ye kamzor bhi hai: agar separator ki lambai badle, to `-2` badalna yaad rakhna padega.

### Optimal

Chalo observation ko niyam banate hain: **pehli value ko chhodkar har value se pehle `, ` jodo**. Tab aakhri value ke baad kabhi kuch judta hi nahi, to kaatne ko kuch nahi.

```python
def join_with_commas(values):
    r = ""
    for i in range(len(values)):
        if i > 0:
            r += ", "
        r += str(values[i])
    return r
```

Chalo `12 -5 0` par haath se chalate hain, index 0 se shuru karke:

- `i = 0`: koi separator nahi. `r = "12"`.
- `i = 1`: `i > 0`, `, ` jodo, phir `-5`. `r = "12, -5"`.
- `i = 2`: `, ` jodo, phir `0`. `r = "12, -5, 0"`.

Line `0` par khatam hoti hai. Badhiya.

Ab speed. C++ me `r += x` usi string ke aakhir me jodta hai, aksar bina copy kiye. Par **`r = r + x` nayi string banata hai aur har baar poora `r` copy karta hai**. 100000 numbers ke saath ye bahut copying hai. Java me `String` kabhi badal nahi sakti, isliye `String` par `+=` bhi har baar poori string copy karta hai. Isi liye Java me **`StringBuilder`** lete hain: `append` aakhir me jodta hai, aur `toString()` final string ek hi baar banata hai.

> **Note:** Dheema tareeka ek baar apne computer par `n = 100000` ke saath chalakar dekho. Intezaar mehsoos karna niyam yaad rakhne ka sabse achha tareeka hai: loop me kabhi `s = s + ...` nahi.

Ek galat raasta jo dekhna chahiye: learner loop me `r += str(x) + ", "` likhta hai aur kaatna bhool jaata hai. Screen par output sahi dikhta hai, par line `, ` par khatam hoti hai. Judge har character milata hai, to ye **Wrong Answer** hai. **Seekh: jab output me separators hon, pehle tay karo ki har separator kiska hai. Yahan pehli ko chhodkar har value apne se pehle wala separator rakhti hai.**

## Code likho

Agar examples aur plan ho gaye, to ye hissa aasan hai. Likhne se pehle kuch sanity checks:

- Kya separator theek `, ` (comma, phir space) hai? Haan.
- Kya `n = 1` par sirf number aata hai? Haan, `if` kabhi nahi chalta.
- Kya C++ me `+=` aur Java me `StringBuilder` se banaya? Haan.
- Kya aakhir me ek new line print hoti hai? Haan.

[[code-tabs]]

Dekho ye hissa kitna chhota hai. Asli kaam ye tay karne me tha ki har separator kahan jaata hai.

## Jaancho aur seekho

Chalo pehle sample par code ko kadam-kadam chalte dekhte hain: har number judta hai aur line kaise badhti hai.

[[visual:join-commas-dry-run]]

### Time complexity kya hai?

Har number ek baar text banta hai aur aakhir me judta hai. Aakhir me jodna pehle wale text ko copy nahi karta, isliye time complexity output ki lambai me `O(n)` hai.

### Space complexity kya hai?

Poori line ke liye `O(n)`, jise print se pehle rakhna hi padta hai.

### Dilchasp observations

- "Pehle ko chhodkar har item se pehle separator lagao" kisi bhi separator ke liye chalta hai: `, ` ya ` - ` ya new line.
- Dheema aur tez tareeka ek hi text print karte hain. Sirf samay badalta hai, isliye sample test kabhi farak nahi dikhata. Sirf bada test dikhata hai.
- Python ka `", ".join(...)` yahi kaam ek call me karta hai.

### Aam galtiyan

- Aakhri number ke baad bacha hua `, `.
- Sirf `,` se jodna aur space bhool jaana.
- Galti se `" ,"` (comma se pehle space) likhna.
- Java me lambi `String` ko loop me `+=` se banana.

### Edge cases jo hamare tests jaanchte hain

Ek number, do numbers, sab zero, sab negative, sabse chhoti aur sabse badi values, aur 100000 numbers jo lagbhag 900000 characters ki line banate hain.

### Interview follow-ups

- "List ko `[12, -5, 0]` ki tarah kaise print karoge?" Pehle `[` aur aakhir me `]` jodo; beech ka hissa wahi hai.
- "Numbers ki jagah words kaise jodoge?" Wahi loop, bas number se text wala kadam nahi.

**Reflection naye idea ko purane se jodta hai: items ke beech separator wahi idea hai jo baadh ke do tukdon ke beech khamba: hamesha tukdon se ek kam.**
