## Samasya

**Ek lowercase letter `c` padho. Agar wo `a`, `e`, `i`, `o` ya `u` hai, to `VOWEL` chhapo. Warna `CONSONANT` chhapo.**

```text
Input:  e
Output: VOWEL
```

School van wale problem ne `||` se 3 comparisons jode the. Ye 5 jodta hai, har vowel ke liye ek. Ye lambi chain hai, aur lambi chains me hi chhoti galtiyan chhupti hain: ek letter gayab, ek `c ==` gayab, ya aadat se type hua `&&`. Ye hamari pehli condition bhi hai jo number ki jagah `char` par hai.

## Samasya samjho

**Input.** Ek line me 1 lowercase letter. Starter ne use pehle se `c` me padh liya hai: C, C++ aur Java me `char`, aur Python aur JavaScript me length 1 ki string.

- Kya letter capital ho sakta hai, jaise `E`? **Nahi.** Input hamesha lowercase hai, isliye hum sirf lowercase vowels se compare karte hain.
- Kya `y` vowel hai? **Yahan nahi.** Statement kehta hai ki is game me `y` consonant hai.
- Kitne letters aa sakte hain? 26. Unme se 5 vowels hain aur 21 consonants.
- Kya digit ya space aa sakta hai? **Nahi.** Tile par hamesha `a` se `z` tak ka ek letter hota hai.

**Output.** Bilkul 1 line: `VOWEL` ya `CONSONANT`.

**Process.** `c` ko har vowel se compare karo. Agar wo unme se **kisi ek** se match kare, to vowel hai. Agar kisi se nahi, to consonant hai.

> **Note:** C, C++ aur Java me ek akela character single quotes me likha jaata hai: `'a'`. Double quotes, `"a"`, string banate hain. Java me `c == "a"` compile nahi hota, kyunki `char` ko `String` se compare nahi kar sakte. Python aur JavaScript me letter ek string hai, isliye wahan `"a"` sahi hai.

## Hal tak pahuncho

Chalo tile game khelte hain.

**Udaharan 1:** `e` → `VOWEL`

Kyun ye example? Ye pehla sample hai. `c == 'a'` false hai. `c == 'e'` true hai. OR ko bas ek true hissa chahiye, isliye check wahin ruk jaata hai. `i`, `o` aur `u` se compare bhi nahi hota.

**Udaharan 2:** `k` → `CONSONANT`

Kyun ye example? Ye doosra sample hai. `k` 5 me se kisi vowel se match nahi karta. Saare 5 hisse false hain, isliye poora OR false hai, aur `else` block chalta hai.

**Udaharan 3:** `u` → `VOWEL`

Kyun ye example? `u` chain ka aakhri vowel hai. 5 comparisons type karte waqt yahi sabse zyada chhoot-ta hai. Agar aapki chain `o` par ruk jaaye, to ye tile `CONSONANT` kehti hai.

**Udaharan 4:** `y` → `CONSONANT`

Kyun ye example? Kuch log `y` ko kabhi-kabhi wala vowel maante hain. Statement baat saaf kar deta hai: yahan ye consonant hai. Aapke code me iske liye chhata comparison nahi hona chahiye.

**Observations.**

- OR true hai agar kam se kam ek hissa true ho. Kyunki letter zyada se zyada ek vowel ke barabar hota hai, zyada se zyada ek hissa hi kabhi true hota hai.
- Kitna kaam hota hai ye letter par nirbhar hai. `a` ko 1 comparison chahiye. Consonant ko saare 5.
- `y` aur `z` ka jawab wahi hai jo `b` ka: sirf list ke 5 letters vowels hain.

### Brute force

Vowels ko ek string me rakho aur usme dhoondho:

```text
READ c
vowels ← "aeiou"
IF c is found in vowels:
    PRINT "VOWEL"
ELSE:
    PRINT "CONSONANT"
```

Python me ye `"aeiou".find(c) != -1` hai. Ye chhota hai aur galat karna mushkil hai, kyunki saare 5 vowels ek jagah baithe hain. Par ye logic ko ek library call ke andar chhupa deta hai. Is chapter me hum khud `||` chain dekhna chahte hain, aur aisa code chahte hain jo C, C++ aur Java me ek hi tarah chale.

### Optimal

```text
READ c
IF c = 'a' OR c = 'e' OR c = 'i' OR c = 'o' OR c = 'u':
    word ← "VOWEL"
ELSE:
    word ← "CONSONANT"
PRINT word
```

Pehle sample par doosra hissa true hai, isliye `word` `VOWEL` hai. Doosre sample par har hissa false hai, aur `else` block `word` ko `CONSONANT` set karta hai.

**Ek galat mod: `&&` chain.** Exam gate problem ke baad aapki ungliyan `&&` type kar sakti hain:

```text
if (c == 'a' && c == 'e' && c == 'i' && c == 'o' && c == 'u')
```

Ye poochta hai: kya letter `a` hai, aur saath me `e`, aur saath me `i`, sab ek saath? Koi letter ek saath 5 letters nahi hota. Condition kabhi true nahi hoti, aur har tile, `a` bhi, `CONSONANT` chhapti hai. Rule zor se bolo: "vowel a **ya** e **ya** i... hai". Wo OR hai.

> **Note:** Ek hi variable par `==` ki chain ka jaldi wala test: agar saari values alag hain, to `&&` kabhi true nahi ho sakta. `x == 1 && x == 2` hamesha false hai. Aisi chain ko lagbhag hamesha `||` chahiye.

**Ek aur galat mod: akele characters.** Ye rule ka chhota roop lagta hai:

```text
if (c == 'a' || 'e' || 'i' || 'o' || 'u')
```

C++ ise `(c == 'a') || 'e' || ...` padhta hai. Akela `'e'` ek character hai, aur C++ me character ek chhota number hai (`'e'` 101 hai). 0 ke alawa koi bhi number true gina jaata hai. Isliye condition hamesha true hai, aur `k` `VOWEL` chhapta hai. Java ye line reject karta hai, kyunki `'e'` `boolean` nahi hai. `||` ke har hisse me apne `c ==` ke saath poora comparison hona chahiye.

**Ek chhota galat mod: ek vowel gayab.** `c == 'a' || c == 'e' || c == 'i' || c == 'o'` dono samples pass kar leta hai. Ye sirf `u` par fail hota hai. Submit se pehle hisse gino: 5 hone chahiye.

## Code likho

Submit se pehle ye check karo:

- Kya operator `||` hai (Python me `or`), `&&` nahi?
- Kya har hisse ka apna `c ==` hai?
- Kya bilkul 5 hisse hain: `a`, `e`, `i`, `o`, `u`?
- C, C++ aur Java me kya vowels single quotes me hain, jaise `'a'`?
- Kya shabd `VOWEL` aur `CONSONANT` capital letters me hain?

[[code-tabs]]

## Jaancho aur seekho

Chalo code ko sample `e` par dry-run karte hain.

[[visual:vowel-tile-dry-run]]

| Step | c | word |
|---|---|---|
| read | e | – |
| check | e | – |
| vowel | e | VOWEL |

Phir `VOWEL` chhapta hai. Check `c == 'e'` ke baad ruk gaya, isliye `i`, `o` aur `u` se kabhi compare nahi hua.

**Time complexity (samay) kya hai?** O(1). Zyada se zyada 5 comparisons aur 1 print. Brute force bhi O(1) hai: wo sirf 5 letters ki string me dhoondhta hai.

**Space complexity kya hai?** O(1): ek letter aur ek word.

**Dilchasp observations.**

- Ulta rule, "consonant hai", `c != 'a' && c != 'e' && c != 'i' && c != 'o' && c != 'u'` hai. Phir se De Morgan: OR ka NOT, NOTs ka AND hai, aur har `==` `!=` ban jaata hai.
- Sabse aam vowel ko pehle rakhne se check average me jaldi rukta hai. English text me wo `e` hai. Jawab wahi rehta hai.
- Agar capital letters allowed hote, to chain ko 10 hisse chahiye hote, ya aap pehle letter ko lowercase me badalte.

**Aam galtiyan.**

- `||` ki jagah `&&`, jo kabhi true nahi hota.
- `c == 'a' || 'e'`, jo C++ me hamesha true hai aur Java me error.
- `u` (ya koi aur vowel) chhod dena.
- Java ya C++ me double quotes wala `"a"`, jo string hai, `char` nahi.

> **Note:** OR chain ke liye pehla hissa, aakhri hissa, aur ek aisa input test karo jisme kuch match na ho. Yahan wo `a`, `u` aur `k` jaisa ek consonant hai. Ye 3 lambi chain ki zyadatar chhoti galtiyan pakad lete hain.

**Related problems.** `in-range-inclusive` ek number ke 2 comparisons par `&&` use karta hai. `same-parity-both` 2 numbers par conditions jodta hai.

**Interview follow-up.** Sirf is chapter ki cheezon se kaise check karoge ki letter consonant hai **aur** `y` nahi hai? Consonant test me ek aur hissa jodo: `c != 'a' && c != 'e' && c != 'i' && c != 'o' && c != 'u' && c != 'y'`. Har hissa sach hona chahiye, isliye is baar `&&` sahi hai.

**Ek match kaafi hai: poore comparisons ko `||` se jodo, aur apne vowels gino.**
