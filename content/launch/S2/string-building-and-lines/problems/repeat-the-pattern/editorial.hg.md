## Samasya

**Har request me ek word `w` aur ek ginti `k` milti hai. `w` ki `k` copies print karo, do copies ke beech ek dash, aur shuru ya aakhir me koi dash nahi. Function `repeatPattern(w, k)` likho jo ye border lautaye.**

```text
Input          Output
3              chai-chai-chai
chai 3         la
la 1           ab-ab
ab 2
```

`chai` teen baar ho to do dash chahiye. `la` ek baar ho to koi dash nahi. `ab` do baar ho to ek dash.

## Samasya samjho

Turant code par mat koodo. Agar pehle ek system se samasya samjhoge, to baad me galti kam hogi.

> **Note:** Interview me code likhne se pehle apne sawaal poochho. Text banane wali samasya me poochho ki text kitna lamba ho sakta hai. Wahi jawab tay karta hai ki dheema tareeka chalega ya nahi.

Chalo statement ko uske **key hisson** me todte hain:

- Hume `t` **requests** milti hain, har line me ek.
- Har request me ek **word `w`** aur ek **ginti `k`** hai.
- Hum `w` ki **theek `k` copies** print karte hain. Na `k - 1`, na `k + 1`.
- **Do copies ke beech ek dash**, to kul `k - 1` dash. Shuru ya aakhir me koi dash nahi.

Koi logic likhne se pehle, chalo code ka dhaancha likh lete hain jise hum bharenge:

```cpp
string repeatPattern(const string& w, int k) {
    // return k copies of w joined by '-'
}
```

Hume pata hai andar kya jaata hai (ek word aur ek ginti) aur bahar kya aata hai (ek string).

### Input ke baare me sawaal

- Kya `k` 1 ho sakta hai? **Haan**. Tab border bas `w` hai, bina dash.
- Kya `k` 0 ho sakta hai? **Nahi**. `k` kam se kam 1 hai.
- `w` me kya hai? **1 se 10 small letters.** Koi space nahi, to `cin >> w` ise padh leta hai.
- Ek border kitna lamba ho sakta hai? **800000 characters tak.** Poore output ka total bhi itna hi hai.

> **Note:** `s = s + w` se bana 800000 characters ka border badhti string ko 100000 baar copy karega. Ye arabon character copies hain. "Kitna lamba?" wala sawaal batata hai ki hume tez tareeka chahiye.

### Output ke baare me sawaal

- Har request ke liye ek line, input ke kram me.
- Line me sirf `w` ki copies aur dash hain.

## Hal tak pahuncho

Pehle kuch examples dekhte hain.

```text
ab 2     ->  ab-ab
```

**Kyun ye example?** Ye sabse chhota case hai jisme dash hai. Do copies, ek dash, aur kuch nahi.

```text
la 1     ->  la
```

**Kyun ye example?** Ek copy me koi dash nahi. Jo code har copy ke baad dash jodta hai wo yahan `la-` print karta hai.

```text
x 4      ->  x-x-x-x
```

**Kyun ye example?** Ek letter wale word se ginna aasan hai: 4 letters aur 3 dash, to lambai `4 + 3 = 7`. Aam taur par lambai `k * len(w) + (k - 1)` hai.

Kuch observations:

- **Dash `k - 1` hain**, copies se ek kam. Ye wahi "items ke beech separator" wala idea hai jo commas se jodne me tha.
- Pehli ko chhodkar har copy se **pehle** ek dash aata hai. Tab aakhir me kabhi extra dash nahi aata.
- Jawab ki lambai shuru se pata hai: `k * (len(w) + 1) - 1`.

### Brute force

`w` ki `k` copies ek list me daalo, phir unhe `-` se jodo:

```python
copies = []
for _ in range(k):
    copies.append(w)
r = "-".join(copies)
```

Ye sahi hai aur Python me tez bhi. Par ye jodne se pehle `k` alag strings memory me rakhta hai, aur C++ ya Java me join tumhe khud likhna padega. To chalo string ko seedha banate hain.

### Optimal

Jawab ek pass me banao: **copy number `j` ke liye, agar `j > 0` to `-` jodo; phir `w` jodo.**

```python
def repeat_pattern(w, k):
    r = ""
    for j in range(k):
        if j > 0:
            r += "-"
        r += w
    return r
```

Chalo `chai 3` par haath se chalate hain, copy 0 se shuru karke:

- `j = 0`: koi dash nahi. `r = "chai"`.
- `j = 1`: `-` jodo, phir `chai`. `r = "chai-chai"`.
- `j = 2`: `-` jodo, phir `chai`. `r = "chai-chai-chai"`.

Loop ruk jaata hai. Teen copies, do dash. Sahi.

Ab speed. C++ me `r += w` usi string ke aakhir me jodta hai. Java me hum **`StringBuilder`** aur `append` lete hain, kyunki `String +=` har baar nayi string banata hai. Dono tarah, jawab ka har character ek baar likha jaata hai.

> **Note:** Chaho to C++ me `r.reserve(k * (w.size() + 1))` ya Java me `new StringBuilder(k * (w.length() + 1))` likho. Final lambai pata hai, to buffer ko kabhi badhna nahi padta. Yahan zaroori nahi, par bade output ke liye achhi aadat hai.

Ek galat raasta jo dekhna chahiye: learner `k - 1` dash ke baare me sochkar `for (j = 0; j < k - 1; j++)` likhta hai. Ab loop copies nahi, dash gin raha hai, aur border me ek copy kam hai. `k = 1` par ye khaali line print karta hai. **Seekh: tay karo ki loop kya ginta hai. Yahan wo copies ginta hai, to `k` baar chalta hai, aur dash wo cheez hai jise hum ek baar chhodte hain.**

## Code likho

Agar examples aur plan ho gaye, to ye hissa aasan hai. Likhne se pehle kuch sanity checks:

- Kya loop theek `k` baar chalta hai? Haan, `j` `0` se `k - 1` tak jaata hai.
- Kya pehli copy dash chhodti hai? Haan, `if (j > 0)`.
- Kya `+=` / `StringBuilder` se banaya? Haan.
- Kya har request ki ek line `'\n'` se print hoti hai, `endl` se nahi? Haan.

[[code-tabs]]

Dekho ye hissa kitna chhota hai. Asli kaam copies aur dash sahi ginne me tha.

## Jaancho aur seekho

Chalo pehle sample par code ko kadam-kadam chalte dekhte hain: har copy judti hai aur har border print hota hai.

[[visual:repeat-pattern-dry-run]]

### Time complexity kya hai?

Har border ka har character ek baar likha jaata hai, to time complexity `O(total output length)` hai, jo yahan zyada se zyada 800000 hai.

### Space complexity kya hai?

Jo string banate hain uske liye `O(ek border ki lambai)`, aur print se pehle jama kiya output.

### Dilchasp observations

- `repeatPattern` bhes badla hua `joinWithCommas` hai: saare items ek hi word hain aur separator `-` hai.
- Final lambai pata ho to memory pehle se reserve kar sakte ho.
- Dheema `s = s + w` tareeka wahi text deta hai, isliye sirf bada test use pakad sakta hai.

### Aam galtiyan

- Aakhri copy ke baad, ya pehli copy se pehle dash.
- `k - 1` copies, kyunki loop dash gin raha hai.
- Java loop me lambe border par `String +=`.
- C++ me har line ke baad `endl`, jo har baar flush karwata hai.

### Edge cases jo hamare tests jaanchte hain

Har line par `k = 1`, ek letter wale words, das letter wale words, 800000 characters ka ek border, aur 10000 chhoti requests.

### Interview follow-ups

- "Border aisa print karo ki uski lambai theek `L` characters ho, aakhri copy kaatkar." Pehle jaise banao aur lambai `L` hote hi ruk jao.
- "Do words baari-baari se, `a-b-a-b`." Wahi loop; word `j % 2` se chuno.

**Reflection naye idea ko purane se jodta hai: separator ke saath dohrana ek aisi list ko jodna hai jisme har item ek jaisa hai.**
