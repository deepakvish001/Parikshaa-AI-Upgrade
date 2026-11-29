## Samasya

**Words ke har jode ke liye har wo letter print karo jo dono words me hai, har letter ek baar, a-z kram me, ya agar koi nahi to `NONE`. Function `commonLetters(a, b)` likho.**

```text
Input           Output
2               ap
papaya apple    mno
mango melon
```

`papaya` me letters `p`, `a`, `y` hain. `apple` me `a`, `p`, `l`, `e`. Dono me `a` aur `p` hain, to jawab `ap` hai: har letter ek baar, `p` se pehle `a`.

## Samasya samjho

Turant code par mat koodo. Agar pehle ek system se samasya samjhoge, to baad me galti kam hogi.

> **Note:** Interview me code likhne se pehle apne sawaal poochho. "Common letters" saaf lagta hai, par isme do sawaal chhupe hain: kya repeat hone wala letter dobara print hoga, aur letters kis kram me aayenge?

Chalo statement ko uske **key hisson** me todte hain:

- Hume small letters ke words ke `t` **jode** milte hain.
- Letter **common** hai jab wo pehle word me **kahin bhi** ho **aur** doosre me bhi kahin ho.
- Har common letter **ek baar** print hota hai, chahe wo repeat ho.
- Letters **a-z kram** me aate hain, kisi word ke kram me nahi.
- Koi common letter na ho to `NONE` print karte hain.

Koi logic likhne se pehle, chalo code ka dhaancha likh lete hain jise hum bharenge:

```cpp
string commonLetters(const string& a, const string& b) {
    // find which letters each word has,
    // then collect the ones both have, from a to z
}
```

Andar ka code abhi nahi pata. Par ye pata hai ki andar kya jaata hai (do words), bahar kya aata hai (zyada se zyada 26 letters ki chhoti string, ya `NONE`), aur ye ki har letter ke liye sawaal bas haan ya nahi hai.

### Words ke baare me sawaal

- Kya word khaali ho sakta hai? **Nahi**. Har ek me kam se kam 1 letter hai.
- Kya word me letter repeat ho sakta hai? **Haan**, jaise `papaya`.
- Kya dono words same ho sakte hain? **Haan**.
- Capitals ya doosre characters? **Nahi**. Sirf `a` se `z`.

### Output ke baare me sawaal

- Jawab kitna lamba ho sakta hai? **Zyada se zyada 26 letters**, kyunki har letter ek baar aata hai.
- Kya hamesha koi common letter hai? **Nahi**. Tab `NONE`.

Ab input aur output samajh aa gaye. Chalo hal dhoondhte hain.

## Hal tak pahuncho

Pehle kuch examples dekhte hain.

```text
papaya apple    ->  ap
```

**Kyun ye example?** Dono words me letters repeat hote hain, aur pehle word me `p`, `a` se pehle hai. Ye "ek baar" aur "a-z kram" dono ek saath jaanchta hai.

```text
roti dal        ->  NONE
```

**Kyun ye example?** Koi common letter nahi. Jawab word `NONE` hona chahiye, khaali line nahi.

```text
moon noon       ->  no
```

**Kyun ye example?** `o` dono words me do baar hai. Letter-dar-letter match karne se wo do baar print hoga.

Haath se hum `papaya apple` chalayenge. Isme dono words me repeats aur kram wala jaal hai, gyarah letters me.

Kuch observations:

- Har word ke liye hume har letter ke baare me bas **haan ya nahi** jaanna hai: kya wo maujood hai?
- Letters sirf **26** hain. To har word ke 26 boxes me sab kuch aa jaata hai, jaise pehle wale count arrays.
- Agar boxes par `0` se `25` tak chalein, to kram **apne aap** a-z hai, aur har letter **apne aap** ek baar aata hai.

### Brute force

Pehla idea: 26 me se har letter ke liye dono words me use dhoondho.

```python
r = "".join(ch for ch in "abcdefghijklmnopqrstuvwxyz" if ch in a and ch in b)
```

Ye sahi hai, aur yahan kaafi tez bhi. Par har `in` ek word par chalta hai, to har word par hum 26 baar tak chalte hain. C++ ya Java me iske liye do nested loops likhoge. Hum har word par ek walk se kaam chala sakte hain.

### Optimal

26 booleans ke do arrays banao, `inA` aur `inB`. `a` par ek baar chalo aur har letter ke liye `inA[ch − 'a'] = true` karo; `b` ke liye bhi yahi. Repeat hone wala letter bas usi box ko dobara `true` karta hai, to repeats ka farak khatam. Phir `c` ko `0` se `25` tak chalao, aur jab `inA[c]` aur `inB[c]` dono true hon, letter `'a' + c` jodo.

```python
def common_letters(a, b):
    in_a = [False] * 26
    in_b = [False] * 26
    for ch in a:
        in_a[ord(ch) - ord("a")] = True
    for ch in b:
        in_b[ord(ch) - ord("a")] = True
    r = ""
    for c in range(26):
        if in_a[c] and in_b[c]:
            r += chr(ord("a") + c)
    if r == "":
        return "NONE"
    return r
```

Chalo ise `papaya apple` par haath se chalate hain, har word ke index 0 se:

- `papaya` par chalo: `p` box 15 mark karta hai, `a` box 0, `p` phir se (box 15 pehle se true), `a` phir se, `y` box 24, `a` phir se. To `inA` 0, 15, 24 par true hai.
- `apple` par chalo: `a` 0 mark karta hai, `p` 15, `p` phir se, `l` 11, `e` 4. To `inB` 0, 4, 11, 15 par true hai.
- `c = 0` par: dono true, `r = "a"`. `c = 4`: sirf `inB`. `c = 11`: sirf `inB`. `c = 15`: dono, `r = "ap"`. `c = 24`: sirf `inA`.
- `r` khaali nahi. `ap` lautao.

> **Note:** Kram **boxes par chalne** se aata hai, words se nahi. Isiliye `papaya`, jisme `p` pehle hai, phir bhi `ap` deta hai.

Ek galat raasta jo dekhne layak hai: pehle word par chalo aur har us letter ko jodo jo doosre word me bhi hai. `papaya apple` par ye `papaa` deta hai: repeats, aur `papaya` ka kram. "Seen" box jodne se repeats hat jaate hain par phir bhi `pa` aata hai. **Seekh: jab output ka kram tay ho (jaise a-z), to usi kram me chalo, input ke kram me nahi.**

Ek aur chook: "letter ko utni baar print karo jitni baar wo dono me hai", counts aur `min` se. Ye alag sawaal ka jawab hai (repeats ke saath common letters), aur `papaya apple` ban jaata hai `aapp`.

## Code likho

Agar examples aur plan ho gaye, to ye hissa aasan hai. Likhne se pehle kuch sanity checks:

- Kya dono arrays **har** jode ke liye naye hain?
- Kya box ka index `ch − 'a'` hai, 0 se 25 tak?
- Kya hum `c` ko 0 se 25 tak, kram se, chalate hain?
- Kya kuch na judne par hum `NONE` lautate hain?

[[code-tabs]]

Dekho ye hissa kitna chhota hai. Asli kaam sochne me tha.

## Jaancho aur seekho

Chalo pehle sample par code ko dekhte hain: har wo box jo dono words me mark hai, aur badhta hua jawab.

[[visual:common-letters-dry-run]]

### Time complexity kya hai?

Har word par ek baar chalte hain, aur boxes par ek baar: har jode ke liye `O(|a| + |b| + 26)`. Saare jodon par Time complexity `O(total letters + 26 · t)` hai.

### Space complexity kya hai?

`O(1)` extra: 26 booleans ke do arrays, words kitne bhi lambe hon.

### Dilchasp observations

- Har letter ke liye ek boolean box ek chhota sa **set** hai. "Kya dono me hai?" tab do boxes ka `and` hai.
- Boxes par chalne se bina sorting ke sorted output milta hai.
- Wahi do arrays aur sawaalon ka jawab dete hain: sirf `a` me wale letters `inA[c] && !inB[c]` hain.

### Aam galtiyan

- Letters ko pehle word ke kram me print karna.
- Har match par letter ek baar print karna, jisse repeats aa jaate hain.
- `NONE` bhoolna aur khaali line print karna.
- Pichle jode ke arrays ko bina saaf kiye dobara use karna.

### Hamare tests kaunse edge cases jaanchte hain

Ek letter ke words, barabar words, bina common letter ke words, ek hi letter se bhare words, dono words me saare 26 letters, `10^5` letters ke lambe words, aur ek test me `10^4` chhote jode.

### Interview follow-ups

- "`a` ke wo letters print karo jo `b` me nahi hain." Test ko `inA[c] && !inB[c]` kar do.
- "`n` words ke common letters." Har letter ke liye gino ki kitne words me wo hai, aur wo letters print karo jinki ginti `n` hai.

**Seekh nayi baat ko purani se jodti hai: 26 boxes ka array, pehle wala counting ka auzaar, ek haan/nahi table ban jaata hai, aur use 0 se 25 tak chalana hume a-z kram muft me deta hai.**
