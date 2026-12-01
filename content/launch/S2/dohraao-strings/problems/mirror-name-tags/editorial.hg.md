## Samasya

**Har tag capital letters ka ek word hai. Ye MIRROR hai jab ulta bhi waisa hi padha jaaye aur sirf letters `A H I M O T U V W X Y` use kare, PALINDROME jab ulta waisa hi padha jaaye par koi aur letter ho, aur warna NO.**

```text
Input       Output
6           MIRROR
WOW         MIRROR
TOOT        PALINDROME
ABBA        MIRROR
MOM         NO
TOM         PALINDROME
RACECAR
```

`WOW`, `TOOT` aur `MOM` dono jaanch pass karte hain. `ABBA` aur `RACECAR` ulte waise hi padhe jaate hain par unme `B`, `R`, `C` aur `E` jaise letters hain. `TOM` me sirf achhe letters hain, par ulta ye `MOT` hai.

## Samasya samjho

Turant code par mat koodo. Agar pehle ek system se samasya samjhoge, to baad me galti kam hogi.

> **Note:** Ye revision problem hai, isliye statement auzaar ka naam nahi batata. Auzaar chunna bhi kaam ka hissa hai. "Ulta bhi waisa hi" aur "har letter ek chhote set me hai" do alag jaanch hain, aur method table me dono ki apni row hai.

Chalo statement ko uske **key hisson** me todte hain:

- Hume capital letters ke `t` **words** milte hain.
- Jaanch 1: kya word **ulta bhi waisa hi padha jaata hai**?
- Jaanch 2: kya **har letter** 11 mirror letters me se ek hai?
- Jawab **dono** par tika hai: haan aur haan matlab MIRROR, haan aur nahi matlab PALINDROME, aur jaanch 1 par nahi matlab NO, jaanch 2 kuch bhi kahe.

Poora program hum khud likhte hain, to pehle uska dhaancha likh lete hain:

```cpp
bool isPalindrome(const string& w) {
    // two indices from both ends
}

bool allMirrorLetters(const string& w) {
    // every letter is in the mirror set
}

int main() {
    // read t; for each word print NO, MIRROR or PALINDROME
    return 0;
}
```

### Input ke baare me sawaal

- Chhote letters? **Nahi**. Sirf `A` se `Z`.
- Word kitna lamba ho sakta hai? **10^5 letters tak**, aur saare words milakar zyada se zyada `2·10^5`. Har jaanch ek hi walk honi chahiye.
- Kya word ek letter ka ho sakta hai? **Haan**. Ek letter hamesha ulta waisa hi padha jaata hai, to wo MIRROR ya PALINDROME hai.

### Output ke baare me sawaal

- Har word ki ek line, capitals me teen me se ek word.
- Kya wo word khaas hai jo jaanch 1 me fail aur jaanch 2 me pass ho? **Nahi**. Wo NO hai.

## Hal tak pahuncho

Pehle kuch examples dekhte hain.

```text
MOM   ->  MIRROR
```

**Kyun ye example?** Dono jaanch pass. Yahi case stall ke maalik ko chahiye.

```text
ABBA  ->  PALINDROME
```

**Kyun ye example?** Jaanch 1 pass, jaanch 2 `B` ki wajah se fail. Jo program sirf palindrome jaanchta hai wo ise MIRROR kehta hai.

```text
TOM   ->  NO
```

**Kyun ye example?** Jaanch 2 pass, jaanch 1 fail. Jo program sirf letters jaanchta hai wo ise MIRROR kehta hai. `ABBA` ke saath ye dikhata hai ki **koi ek jaanch akeli** kaafi nahi.

Kuch observations:

- Jaanch 1 do-indices wala pattern hai: `i` baayein se, `j` daayein se, pehle alag jode par ruko.
- Jaanch 2 hai "kya ye letter ek chhote set me hai?". Sirf capital letters ke saath 26-box table `good[c − 'A']` ek array access me jawab deti hai.
- Jaanch ka kram kaam bacha sakta hai: jaanch 1 fail ho to turant NO print kar sakte hain.

### Brute force

Ulta word banao aur milao, aur har letter ko 11 mirror letters ki list me dekho:

```python
rev = ""
for c in w:
    rev = c + rev
if rev != w:
    out.append("NO")
elif all(c in "AHIMOTUVWXY" for c in w):
    out.append("MIRROR")
else:
    out.append("PALINDROME")
```

Ye sahi hai, par `rev = c + rev` har letter par poori string copy karta hai. `10^5` letters ka word lagbhag `5·10^9` character copies banata hai. Bahut zyada dheema.

### Optimal

Do chhote functions, har ek ek walk:

1. `isPalindrome(w)`: `i = 0`, `j = len − 1`; jab tak `i < j`, agar `w[i] != w[j]` to false lautao, warna dono ko andar le jao. True lautao.
2. `allMirrorLetters(w)`: har letter ke liye, agar `good[c − 'A']` false hai to false lautao. True lautao.

Phir: palindrome nahi to NO; palindrome aur saare mirror letters to MIRROR; warna PALINDROME.

Chalo pehle sample par haath se chalate hain, word 0 se shuru karke:

- `WOW`: `W = W`, phir `i = j = 1`, ruko: palindrome. `W`, `O`, `W` sab achhe: MIRROR.
- `TOOT`: `T = T`, `O = O`: palindrome; sab achhe: MIRROR.
- `ABBA`: palindrome. `A` achha hai, `B` nahi: PALINDROME.
- `MOM`: MIRROR. `TOM`: `T` aur `M` turant alag: NO.
- `RACECAR`: palindrome; `R` achha nahi: PALINDROME.

> **Note:** Table `good` ek hi baar bharti hai, koi bhi word padhne se pehle. Har word ke liye dobara bharna chalta hai, par bekaar kaam hai; usse bhi zaroori, 11 letters ek hi jagah ek baar likhne se typo pakadna aasan hota hai.

Ek galat raasta jo dekhna chahiye: "MIRROR jab letters aaine me waise dikhein" padhne ke baad sirf letter wali jaanch likhne aur palindrome ko chhoti baat maanne ka mann karta hai. `TOM` par ye MIRROR print karta hai. Kuch log sirf palindrome wali jaanch likhte hain aur `ABBA` ke liye MIRROR print karte hain. **Seekh: jab niyam me "aur" ho, to har hisse ki ek jaanch likho, har hisse ko uske apne example se test karo, aur tabhi unhe jodo.**

## Code likho

Agar examples aur plan ho gaye, to ye hissa aasan hai. Likhne se pehle kuch sanity checks:

- Kya palindrome loop `i < j` par rukta hai, taaki ek letter wala word palindrome ho? Haan.
- Kya `j` `len − 1` se shuru hota hai, `len` se nahi? Haan, aur C++ me pehle `size()` ko `int` me cast karte hain.
- Kya `good` theek 11 letters se bhari hai? Haan.
- Kya non-palindrome ke liye NO print hota hai jab har letter achha ho tab bhi? Haan.

[[code-tabs]]

Dekho ye hissa kitna chhota hai. Asli kaam sochne me tha.

## Jaancho aur seekho

Chalo pehle sample par code ko kadam-kadam chalte dekhte hain: har tag aur wo kis dabbe me jaata hai.

[[visual:mirror-name-tags-dry-run]]

### Time complexity kya hai?

Har jaanch word ko zyada se zyada ek baar chalti hai, to length `L` ka word `O(L)` leta hai, aur saare tags ke liye Time complexity `O(total length)` hai.

### Space complexity kya hai?

`O(1)` extra: 26-box table aur do indices.

### Dilchasp observations

- Jawab ki teen values hain kyunki do haan-ya-nahi jaanch chaar cases deti hain, aur unme se do (non-palindromes) ka jawab ek hi NO hai.
- Allowed letters ka chhota set ek 26-box table hai, letter count wala hi auzaar, bas har box me true ya false.
- Pehle palindrome jaanchne se zyaadatar random words ke liye letter jaanch chhoot jaati hai.

### Aam galtiyan

- Sirf palindrome, ya sirf letters jaanchna.
- Ulta word `rev = c + rev` se banana, jo quadratic hai.
- `j` ko `len` se shuru karna aur ant ke aage padhna.
- Mirror letters ki list me typo, jaise `Y` chhod dena.

### Edge cases jo hamare tests jaanchte hain

Ek letter wale words jo mirror hote hain aur jo nahi, sirf mirror letters wale words jo palindrome nahi (`AH`, `TOM`), aise palindromes jinka akela bura letter beech me hai, even aur odd lengths, `10^5` letters ka ek word, aur 10,000 chhote words.

### Interview follow-ups

- "`b` aur `d` jaise letters ek doosre ki aaine wali chhavi hain." Tab tag mirror hai agar har `w[i]`, `w[j]` ka mirror partner ho: har letter se uske partner ki table barabari wali jaanch ki jagah le leti hai.
- "Tag me spaces ko nazarandaaz karo." Milane se pehle `i` aur `j` ko spaces ke aage le jao, cleaning ke baad palindrome jaisa.

**Reflection naye idea ko purane se jodta hai: do-indices wali palindrome jaanch aur 26-box table, do purane auzaar, ek "aur" se jude.**
