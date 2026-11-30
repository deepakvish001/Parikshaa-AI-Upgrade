## Samasya

**Hume lowercase letters ka ek word milta hai. Hume alphabet ke kram me `a` se `z` tak har wo letter print karna hai jo usme kabhi nahi aata, ya `NONE` agar saare 26 aate hain. Ye kaam hum function `missingLetters(s)` ke andar karte hain.**

```text
Input                            Output
hockeyplayersjumpforgoldmedal    binqtvwxz
```

Word 17 alag letters use karta hai. Baaki 9 kabhi nahi aate, isliye hum unhe `b` se `z` tak print karte hain.

## Samasya samjho

Turant code par mat koodo. Agar pehle ek system se samasya samjhoge, to baad me galti kam hogi.

> **Note:** Interview me code likhne se pehle apne sawaal poochho. "Agar kuch gaayab na ho to kya print karun?" wo sawaal hai jo log bhool jaate hain, aur yahan iska apna jawab hai: `NONE`.

Chalo statement ko uske **key hisson** me todte hain:

- Hume **ek word** milta hai jisme **sirf lowercase letters** hain.
- Hume ye dekhna hai ki letter **aata hai ya nahi**, ye **nahi ki kitni baar**.
- Hum **gaayab** letters print karte hain, **alphabet ke kram me**, **bina spaces** ke.
- Agar koi letter gaayab nahi, to hum **`NONE`** print karte hain, kabhi khaali line nahi.

Koi logic likhne se pehle, chalo code ka dhaancha likh lete hain jise hum bharenge:

```cpp
string missingLetters(const string& s) {
    string res;
    // add every letter that never shows up in s, from 'a' to 'z'
    if (res.empty()) return "NONE";
    return res;
}
```

Gaayab letters dhoondhna abhi nahi pata. Par ye pata hai ki andar kya jaata hai (ek word), bahar kya aata hai (ek chhoti string ya `NONE`), aur `NONE` ki jaanch bilkul aakhir me aati hai.

### Word ke baare me sawaal

- Kya ye khaali ho sakta hai? **Nahi**. Kam se kam 1 letter hota hai.
- Kitna lamba ho sakta hai? **10^5 letters tak.**
- Kya letter dohra sakta hai? **Haan**. `mississippi` me chaar `s` hain.
- Kya isme capitals ya digits ho sakte hain? **Nahi**. To `c − 'a'` hamesha 0 aur 25 ke beech hai.

### Jawab ke baare me sawaal

- Ye kitna lamba ho sakta hai? **Zyada se zyada 25 letters**, kyunki word me kam se kam ek letter hai.
- Kya ye khaali ho sakta hai? **Nahi**. Khaali jawab `NONE` ban jaata hai.

> **Note:** "`a` se `z`" wala kram ek tohfa hai. Agar hum letters ko alphabet ke kram me dekhein, to jawab bina sorting ke sorted nikalta hai.

### Output ke baare me sawaal

- Ek line: gaayab letters saath jode hue, ya word `NONE`.

Ab input aur output samajh aa gaye. Chalo hal dhoondhte hain.

## Hal tak pahuncho

Pehle kuch examples dekhte hain.

```text
aeiou   ->  bcdfghjklmnpqrstvwxyz
```

**Kyun ye example?** Ise aankh se jaanchna aasan hai: sirf paanch vowels aate hain, to jawab 21 consonants hain.

```text
abcdefghijklmnopqrstuvwxy   ->  z
```

**Kyun ye example?** Sirf **aakhri** letter gaayab hai. Jo loop ek box pehle ruk jaata hai, wo `z` kabhi nahi jaanchta aur yahan `NONE` print karta hai.

```text
jackfruitvendorsquizmybigwaxyhelp   ->  NONE
```

**Kyun ye example?** Har letter aata hai. Ye "koi jawab nahi" wala case hai, aur iska apna output chahiye.

Haath se chalane ke liye hum pehla sample, `hockeyplayersjumpforgoldmedal`, lenge. Isme dohraye hue letters hain aur nau gaayab letters poori alphabet me bikhre hain, `z` ke saath.

Kuch observations:

- Sirf **26 mumkin letters** hain, aur har ek ki position `c − 'a'` 0 se 25 ke beech hai.
- To kaunse letters dekh liye, ye yaad rakhne ke liye 26 boxes kaafi hain.
- Boxes ko 0 se 25 tak chalana aur `'a' + i` se index ko wapas letter banana gaayab letters **pehle se kram me** deta hai.

### Brute force

Sabse seedha idea: 26 me se har letter ke liye poora word padho aur use dhoondho.

```python
for letter in "abcdefghijklmnopqrstuvwxyz":
    found = False
    for c in s:
        if c == letter:
            found = True
    if not found:
        res += letter
```

Ye sahi hai. Par ye word **26 baar** padhta hai. 10^5 letters ke liye ye 2.6 million kadam hain. Yahan chal jaata hai, par hum word **ek hi baar** padh sakte hain.

### Optimal

Hum lesson ka **26-box array** lete hain jiska index `c − 'a'` hai. Is baar har box ko sirf haan ya na batana hai, isliye usme `true` ya `false` rehta hai.

1. `seen[0..25]` sab `false` se shuru hote hain.
2. Word ke har letter `c` ke liye: `seen[c − 'a'] = true`.
3. `i` ke liye 0 se 25 tak: agar `seen[i]` ab bhi `false` hai, to jawab me `'a' + i` jodo.
4. Agar jawab khaali hai, to `NONE` lautao.

Chalo `hockeyplayersjumpforgoldmedal` par haath se chalate hain. Index 0 se shuru karke, pehla pass `h` (box 7), `o` (box 14), `c` (box 2), `k` (box 10), `e` (box 4), `y` (box 24) waghera dekhta hai. Jab koi letter dobara aata hai, jaise doosra `o`, uska box pehle se `true` hai aur bas `true` hi rehta hai. Pass ke baad 17 boxes `true` hain.

Ab doosra loop, box 0 se:

- Box 0 (`a`) `true` hai. Chhodo.
- Box 1 (`b`) `false` hai. Jawab `b` hai.
- Boxes 2 se 7 `true` hain. Box 8 (`i`) `false` hai: `bi`.
- Box 13 (`n`): `bin`. Box 16 (`q`): `binq`. Box 19 (`t`): `binqt`.
- Boxes 21, 22 aur 23 (`v`, `w`, `x`): `binqtvwx`.
- Box 24 (`y`) `true` hai. Box 25 (`z`) `false` hai: `binqtvwxz`.

Jawab `binqtvwxz` hai, jaisa chahiye tha.

Ek galat raasta jo dekhna chahiye: kuch log doosra loop `i < 25` likhte hain, ye sochkar ki "aakhri letter 25 hai". Tab box 25 kabhi jaancha nahi jaata. Hamare sample par jawab se `z` gaayab ho jaata hai, aur word `abcdefghijklmnopqrstuvwxy` par jawab `NONE` ban jaata hai. **Seekh: 26 boxes ke indexes 0 se 25 hain, isliye loop `i < 26`, yaani `i <= 25`, tak chalta hai.**

## Code likho

Agar examples aur plan ho gaye, to ye hissa aasan hai. Likhne se pehle kuch sanity checks:

- Kya har box `false` se shuru hota hai? Haan.
- Kya index `c − 'a'` hai, `c` nahi? Haan, akela `c` 97 ya usse zyada hoga.
- Kya doosra loop saare 26 boxes jaanchta hai? Haan, `i < 26`.
- Kya kuch gaayab na ho to hum `NONE` lautate hain? Haan.

[[code-tabs]]

Dekho ye hissa kitna chhota hai. Asli kaam sochne me tha.

## Jaancho aur seekho

Chalo pehle sample par doosre loop ko chalte dekhte hain: har wo box jo ab bhi `false` hai, aur badhta hua jawab.

[[visual:missing-letters-dry-run]]

### Time complexity kya hai?

Pehla pass har letter par ek kadam hai, aur doosra loop hamesha 26 kadam ka hai, to time complexity `O(n + 26)` hai, yaani `O(n)`.

### Space complexity kya hai?

`O(1)` extra: 26 boxes, word kitna bhi lamba ho.

### Dilchasp observations

- Jab sirf "hai ya nahi" maayne rakhta hai, to count array gintiyon ki jagah `true`/`false` rakh sakta hai.
- Boxes ko index ke kram me chalane se output muft me sorted milta hai.
- Jawab kabhi 25 letters se lamba nahi hota, chahe word 10^5 letters ka ho.

### Aam galtiyan

- `NONE` ki jagah khaali line print karna.
- `!seen[i]` ki jagah `seen[i]` jaanchna, jo aane wale letters print karta hai.
- Doosra loop `i < 25` par rokna, jisse `z` kabhi nahi jaancha jaata.
- `c − 'a'` ki jagah `c` ko index banana.

### Edge cases jo hamare tests jaanchte hain

Ek akela letter, sirf `z` gaayab, sirf `a` gaayab, har letter random kram me, har letter ulte kram me, ek letter dohraaya hua, aur 10^5 letters ke words, har letter ke saath bhi aur bina bhi.

### Interview follow-ups

- "Kya word pangram hai (kya ye har letter use karta hai)?" Theek tab, jab jawab `NONE` ho.
- "Ise pangram banane ke liye kitne letters jodne padenge?" Jawab ki lambai, ya `NONE` ke liye 0.

**Reflection naye idea ko purane se jodta hai: 26-box array ek count array hai, aur "kaunsa box ab bhi zero hai?" poochhna hi gaayab cheez dhoondhne ka tareeka hai.**
