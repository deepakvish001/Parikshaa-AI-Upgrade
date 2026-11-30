## Samasya

**Hume `n` book codes milte hain, har ek `1` se `100000` tak, aur ek shelf `L` se `R`. `L` se `R` tak ke jo codes kam se kam ek baar aate hain, unme se wo lautana hai jo sabse kam baar aata hai, tie par chhota code, ya `-1` agar koi nahi aata, function `rarestInRange(a, lo, hi)` ke andar.**

```text
Input                Output
8 3 8                4
5 3 9 5 4 3 5 2
```

Shelf `3` se `8` par: kitaab `3` ki `2` slips hain, kitaab `4` ki `1`, kitaab `5` ki `3`, aur kitaabon `6`, `7`, `8` ki koi nahi. Sabse kam issue hui kitaab `4` hai.

## Samasya samjho

Turant code par mat koodo. Agar pehle ek system se samasya samjhoge, to baad me galti kam hogi.

> **Note:** Interview me code likhne se pehle apne sawaal poochho. Yahan teen chhote shabd, "kam se kam ek baar", tay karte hain ki hum kaunse boxes dekh bhi sakte hain.

Chalo statement ko uske **key hisson** me todte hain:

- Hume `n` **codes** milte hain, har slip ka ek. Codes dohraate hain: mashhoor kitaab ki kai slips hoti hain.
- Sirf **`L` se `R`** tak ke codes maayne rakhte hain. Dono sire shelf par hain.
- Jis code ki **koi slip nahi**, wo candidate nahi hai. Uski ginti `0` hai, sabse chhoti mumkin, par wo kabhi issue nahi hua.
- Baaki me se hume **sabse kam ginti** chahiye. Tie par **chhota code**.
- Agar `L` se `R` tak kisi ki slip nahi, to jawab **`-1`** hai.

Koi logic likhne se pehle, chalo code ka dhaancha likh lete hain jise hum bharenge:

```cpp
int rarestInRange(const vector<int>& a, int lo, int hi) {
    // count the codes
    // walk the shelf and keep the rarest issued code
    return best;
}
```

### Array ke baare me sawaal

- Kya ye khaali ho sakta hai? **Nahi**. Kam se kam 1 slip hai.
- Kitna lamba ho sakta hai? **10^5 slips tak.**
- Codes kya hain? **1 se 100000 tak.** Itne chhote ki har code ka ek box ban sake.

### Shelf ke baare me sawaal

- Kya `L` `R` ke barabar ho sakta hai? **Haan**. Tab shelf par ek kitaab hai.
- Kya `L` aur `R` shelf par hain? **Haan**, dono sire gine jaate hain.
- Kya koi slip shelf ke bahar ho sakti hai? **Haan**. Wo slips doosri shelves ki hain.

> **Note:** "Kam se kam ek baar", "sabse kam ginti" aur "tie par chhota code" teen alag niyam hain. Har ek ko `if` ka apna hissa banakar likho.

## Hal tak pahuncho

Pehle kuch examples dekhte hain.

```text
shelf 3..8, codes 5 3 9 5 4 3 5 2
answer 4
```

**Kyun ye example?** Isme har jaal hai. Kitaabon `6`, `7`, `8` ki ginti `0` hai, aur wo jeetni nahi chahiye. Kitaabon `9` aur `2` ki `1` slip hai, par wo shelf ke bahar hain. Shelf ke andar kitaab `4` ki sabse kam slips hain.

```text
shelf 1..9, codes 4 8 4 8 6 6
answer 4
```

**Kyun ye example?** Kitaabon `4`, `6` aur `8` sabki `2` slips hain. Ye tie hai, aur sabse chhota code, `4`, jeetta hai.

```text
shelf 10..20, codes 1 2 3 25
answer -1
```

**Kyun ye example?** Koi slip shelf par nahi, to koi jawab nahi, aur hum `-1` print karte hain.

Kuch observations:

- Sirf **har code ki kitni slips hain** ye maayne rakhta hai, slips ka kram nahi.
- `L` se `R` tak upar chalne par codes badhte kram me milte hain. To agar hum best ko sirf **strictly** chhoti ginti par badlein, to us ginti wala pehla code, sabse chhota, bana rehta hai.

### Brute force

Chalo index 0 se sabse seedhe idea se shuru karte hain: slips par har alag code jo `L` se `R` ke beech hai, use poori list me dobara gino, aur sabse kam ginti wala rakho.

```python
best, best_count = -1, 0
for v in sorted(set(a)):
    if lo <= v <= hi:
        c = a.count(v)
        if best == -1 or c < best_count:
            best, best_count = v, c
```

Ye sahi hai, aur ye kabhi bina slip wala code nahi dekhta, kyunki ye codes sirf list se leta hai. Par har `a.count(v)` saari `n` slips chalta hai. `10^5` alag codes ke saath ye lagbhag `10^10` kadam hain. Bahut zyada slow.

### Optimal

**Count array** saari ginti ek pass me kar deta hai. `L` se `R` tak ke codes zyada se zyada `R` hain, to `R + 1` boxes kaafi hain, aur `R` se bade code wali har slip hum chhod dete hain. Har slip `x <= R` ke liye `cnt[x] += 1` karo.

Phir `best = -1` ke saath `v` ko `L` se `R` tak chalo:

- Agar `cnt[v] == 0`, chhod do: kitaab kabhi issue nahi hui.
- Agar `best` `-1` hai, ya `cnt[v] < cnt[best]`, to `v` ab tak sabse kam wala hai: `best = v`.

Chalo ise haath se chalate hain, index `0` se, `5 3 9 5 4 3 5 2` par, shelf `3` se `8`. Slip `9` `8` se upar hai, to wo chhoot jaati hai. Ginne ke baad:

```text
v:    0 1 2 3 4 5 6 7 8
cnt:  0 0 1 2 1 3 0 0 0
```

- `v = 3`: `cnt = 2`, aur `best` `-1` hai. Le lo: `best = 3`.
- `v = 4`: `cnt = 1`, aur `1 < 2`. Le lo: `best = 4`.
- `v = 5`: `cnt = 3`, aur `3 < 1` galat hai. `4` rakho.
- `v = 6`, `7`, `8`: `cnt = 0`. Chhod do.

Jawab `4` hai. Box `2` me bhi `1` slip hai, par walk `3` se shuru hota hai, to wo kabhi dekha hi nahi jaata.

**Galat raasta: khaali boxes bhool jaana.** Ek jaldi wala version `best = lo` se shuru karta hai aur har `cnt[v] < cnt[best]` le leta hai. Hamare example par box `6` me `0` hai, aur `0 < 1`, to ye `6` jawab deta hai. **Par ye galat jawab hai!** Kitaab `6` kabhi issue nahi hui. Ye kabhi `-1` bhi print nahi kar sakta. **Seekh: jab sabse kam ginti chahiye, khaali box ek jaal hai, to pehle `cnt[v] > 0` test karo.**

## Code likho

Likhne se pehle kuch sanity checks:

- Kya count array ka size `R + 1` hai? Haan, to kitaab `R` ka box hai.
- Kya walk `L` se `R` tak jaata hai, dono shaamil? Haan.
- Kya khaali boxes chhoot jaate hain? Haan, `cnt[v] > 0` se.
- Kya test strict hai, `<`? Haan, to tie par chhota code jeetta hai.
- Kya `best` `-1` se shuru hota hai? Haan, to khaali shelf `-1` print karti hai.

[[code-tabs]]

## Jaancho aur seekho

Chalo pehla sample dekhte hain: slips boxes bharti hain, phir `3` se `8` tak ka walk sabse kam issue hui kitaab rakhta hai.

[[visual:rarest-range-dry-run]]

### Time complexity kya hai?

Ginna `O(n)` hai. Walk zyada se zyada `R - L + 1` boxes ka hai. Kul milakar Time complexity `O(n + R)` hai, zyada se zyada lagbhag `2 * 10^5` kadam.

### Space complexity kya hai?

Count array ke liye `O(R)` extra.

### Dilchasp observations

- Yahi walk `>` ke saath sabse aam kitaab dhoondhta hai. Naye hisse sirf shelf ki seemaayein aur khaali boxes chhodna hain.
- Tie ka niyam walk ke kram se muft milta hai: upar jaana aur strict `<` use karna pehla, sabse chhota code rakhta hai.

### Aam galtiyan

- Ginti `0` wale box ko jeetne dena, to kabhi issue na hui kitaab print hoti hai, aur `-1` kabhi nahi.
- `L` se `R` ki jagah saare codes chalna, to doosri shelf ki kam li gayi kitaab jeet jaati hai.
- `<=` use karna, to tie par bada code chhote ko badal deta hai.
- `R + 1` ki jagah `R` boxes banana, to kitaab `R` ka box nahi hota.

### Hamare tests kaunse edge cases check karte hain

Ek slip; ek kitaab ki shelf (`L = R`); codes `1` aur `100000`; shelf par koi slip nahi; shelf ke theek bahar ek kam li gayi kitaab; tie jahan bade codes input me pehle aate hain; aur shelves jahan har box bhara hai.

### Interview follow-ups

- "Kai shelves, ek ke baad ek." Ek baar gino, phir har shelf chalo; ginti kabhi nahi badalti.
- "Iski jagah shelf ki sabse aam kitaab print karo." Test ko `>` kar do; ab khaali boxes nahi jeet sakte, kyunki `0` kabhi sabse bada nahi hota jab tak shelf khaali na ho.

**Reflection: jab khaali boxes allowed hon to sabse kam ginti ek jaal hai, to pehle tay karo ki kaunse boxes asli candidates hain, phir sirf unhe compare karo.**
