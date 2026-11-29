## Samasya

**`n` coach numbers ki list ko in place ulto aur print karo, ek recursive function `reverseFrom(a, i)` se jo `a[i]` ko uske mirror `a[n - 1 - i]` se swap karta hai aur phir beech ka hissa sambhalta hai.**

```text
Input                        Output
8                            40 9 26 18 5 31 7 12
12 7 31 5 18 26 9 40
```

Pehla coach aakhri ban jaata hai, doosra doosra-aakhri, aur aise hi. Chaar swaps aath numbers ko ulat dete hain.

## Samasya samjho

Turant code par mat koodo. Agar pehle ek system se samasya samjhoge, to baad me galti kam hogi.

> **Note:** Interview me code likhne se pehle apne sawaal poochho. Ulatne ke liye poochho "kya main array badal sakta hoon, ya naya banana hai?" aur "kya lambai odd ho sakti hai?". Pehla function ka dhaancha tay karta hai, doosra base case.

Chalo statement ko uske **key hisson** me todte hain:

- Hume `n` coach numbers ka **ek array** milta hai.
- Hum **wahi numbers ulte kram me** ek line me print karte hain.
- Function array ko **in place** badalta hai. Ye kuch nahi lautata; nateeja badla hua array hai.
- `reverseFrom(a, i)` jodi `i` aur `j = n - 1 - i` par kaam karta hai, phir **`i + 1` par recurse** karta hai.

Koi logic likhne se pehle, chalo code ka dhaancha likh lete hain:

```cpp
void reverseFrom(vector<long long>& a, int i) {
    // j is the mirror of i
    // base case: i and j met or crossed
    // recursive case: swap a[i] and a[j], then the middle part
}
```

Dhyan do parameter `vector<long long>&` hai, `const` **ke bina**: function ko bulane wale ka array badalna hai. Agar hum copy bhejenge, to swaps copy par honge aur bulane wale ko kuch nahi dikhega.

### Array ke baare me sawaal

- Kya `n` 1 ho sakta hai? **Haan.** Tab swap karne ko kuch nahi.
- Kya `n` even ho sakta hai? **Haan**, aur odd bhi. Dono chalne chahiye.
- Kya numbers dohra sakte hain? **Haan.** Ulatne me isse farq nahi padta.
- Kitna lamba? **5000 tak.** Har call ek jodi sambhalti hai, to gehraai lagbhag 2500 hai.

### Output ke baare me sawaal

- Ek line, single spaces, `n` numbers. `n = 1` par bas wahi number.

> **Note:** Even aur odd lambai alag tareeke se khatam hoti hain. `n = 8` me aakhri jodi `(3, 4)` hai aur phir `i = 4, j = 3` ek doosre ke **paar** ho jaate hain. `n = 5` me aakhri jodi `(1, 3)` hai aur phir `i = j = 2` beech wale element par **milte** hain. Ek base case, `i >= j`, dono ko sambhalta hai.

Ab input aur output samajh aa gaye. Chalo hal dhoondhte hain.

## Hal tak pahuncho

Pehle kuch examples dekhte hain.

```text
2
1 2      ->  2 1
```

**Kyun ye example?** Ye asli kaam wala sabse chhota case hai: theek ek swap, `(0, 1)`, aur phir `i = 1, j = 0` paar ho gaye.

```text
5
1000000000 3 3 8 1   ->  1 8 3 3 1000000000
```

**Kyun ye example?** Odd lambai. Do swaps, phir `i = j = 2`: beech wala element wahin rehta hai. Isme ek dohraayi value aur sabse bada allowed number bhi hai.

```text
8
12 7 31 5 18 26 9 40   ->  40 9 26 18 5 31 7 12
```

**Kyun ye example?** Even lambai aur saare numbers alag, to har galat swap dikh jaata hai. Aakhri jodi `(3, 4)` bilkul beech me hai, jahan "ek se chuk" wala rukna galat jaata hai. Hum ise haath se chalane ke liye lenge.

Kuch observations:

- Dono ends swap karne ke baad, ulatne ko `a[i + 1 .. j - 1]` bachta hai: **chhote hisse par wahi kaam**. Yahi recursive case hai.
- Har call `i` ko ek right aur `j` ko ek left le jaati hai, to wo hamesha milte ya paar hote hain.
- Har element ek baar chhua jaata hai, to kaam `O(n)` hai.

### Brute force

End se shuru tak ek naya array banao:

```python
b = []
for k in range(n - 1, -1, -1):
    b.append(a[k])
```

Ye sahi hai, par isse `n` size ka doosra array chahiye, aur ye **in place** nahi ulatta. Arrays chapter ka swap wala idea behtar hai, aur yahan hum use recursively likhte hain.

### Optimal

Hum **leap of faith** lagate hain. Maan lo `reverseFrom(a, i + 1)` beech ke hisse ko sahi ulat deta hai. To `reverseFrom(a, i)` ko bas pehle bahar wali jodi theek karni hai:

```python
def reverse_from(a, i):
    j = len(a) - 1 - i
    if i >= j:
        return
    a[i], a[j] = a[j], a[i]
    reverse_from(a, i + 1)
```

**Base case** `i >= j` hai: beech me zero ya ek element bacha hai, aur wo pehle se ulta hai. **Recursive case** bahar ki jodi swap karta hai aur baaki ke liye `i + 1` wali call par bharosa karta hai. Yahan kaam call se **pehle** hota hai, neeche jaate waqt; wapas aate waqt kuch nahi hota.

Chalo ise `12 7 31 5 18 26 9 40` par haath se chalate hain, `i = 0` se shuru karke:

- `i = 0, j = 7`: 12 aur 40 swap → `40 7 31 5 18 26 9 12`.
- `i = 1, j = 6`: 7 aur 9 swap → `40 9 31 5 18 26 7 12`.
- `i = 2, j = 5`: 31 aur 26 swap → `40 9 26 5 18 31 7 12`.
- `i = 3, j = 4`: 5 aur 18 swap → `40 9 26 18 5 31 7 12`.
- `i = 4, j = 3`: `i >= j`, base case, return. Uske upar ka har frame bhi return karta hai.

Hum `40 9 26 18 5 31 7 12` print karte hain.

> **Note:** Paanchon frames **usi** array par kaam karte hain. Har frame me sirf `i` alag hai. Isiliye `reverseFrom(a, 0)` ke lautne ke baad bulane wale ko ulta array dikhta hai, jabki function kuch nahi lautata.

Ek galat raasta jo dekhna chahiye: aam pehli koshish base case `if i >= n: return` lagati hai, "array ke end par ruko". Ye `(0, 7)`, `(1, 6)`, `(2, 5)`, `(3, 4)` swap karti hai, aur phir chalti rehti hai: `(4, 3)`, `(5, 2)`, `(6, 1)`, `(7, 0)`. Inme se har ek jodi ko **wapas** swap karta hai. Output asli array hi hai. **Seekh: do-index walk me rukna wahan hai jahan indexes milte hain, wahan nahi jahan array khatam hota hai. Aadha kaam hi poora kaam hai.**

## Code likho

Agar examples aur plan ho gaye, to ye hissa aasan hai. Likhne se pehle kuch sanity checks:

- Kya `j` ko `n - 1 - i` se nikaala, `n - i` se nahi? Haan; `n - i`, `i = 0` par end ke paar padhta.
- Kya base case `i >= j` hai, taaki "milna" aur "paar hona" dono walk khatam karein? Haan.
- Kya array reference se jaata hai (C++ me bina `const`)? Haan, to swaps bulane wale tak pahunchte hain.
- Kya hum surakshit swap karte hain? Haan: code pehle `a[i]` ko `tmp` me rakhta hai (upar wala chhota Python dono ek saath swap karta hai), to koi value nahi khoti.
- Kya gehraai surakshit hai? `n = 5000` ke liye lagbhag 2501 frames.

[[code-tabs]]

Dekho ye hissa kitna chhota hai. Asli kaam ye chunne me tha ki kahan rukna hai.

## Jaancho aur seekho

Chalo pehle sample par code ko chalte dekhte hain: neeche jaate waqt chaar swaps, phir base case.

[[visual:reverse-array-recursive-dry-run]]

### Time complexity kya hai?

Lagbhag `n / 2` calls hain, har ek me ek swap, to time complexity `O(n)` hai.

### Space complexity kya hai?

Array in place badalta hai, to koi doosra array nahi. Call stack me lagbhag `n / 2` frames hote hain, to stack ke liye `O(n)` extra space. Do indexes wala loop version `O(1)` hai.

### Dilchasp observations

- Ye recursion apna kaam call se **pehle** karta hai. Sum aur max wale recursions ne kaam call ke **baad** kiya, wapas aate waqt. Dono theek hain; poochho ki problem ko kaunsa kram chahiye.
- Function kuch nahi lautata (`void`). Ye sirf isliye kaam ka hai kyunki array reference se share hota hai.
- Mirror index `n - 1 - i` palindrome check jaisa hi idea hai: wahan hum jodi **compare** karte hain, yahan **swap**.

### Aam galtiyan

- `i` ke `n` tak pahunchne tak recursion: har jodi do baar swap hoti hai aur kuch nahi badalta.
- `i + 1 >= j` par rukna: even `n` me beech ki jodi bina swap ke reh jaati hai.
- `j = n - i` lena: end se ek aage padhta hai.
- C++ me array ko value se bhejna: bulane wale ka array nahi badalta.

### Edge cases jo hamare tests jaanchte hain

`n = 1`, `n = 2`, odd aur even lambai, ek palindrome, sab barabar values, beech ki do values alag, sabse bade numbers, aur 5000 coaches wale arrays.

### Interview follow-ups

- "Sirf index `l` se `r` tak ka hissa ulto." Dono indexes bhejo: `reverseRange(a, l, r)` swap karta hai aur `reverseRange(a, l + 1, r - 1)` bulata hai.
- "Bina recursion ke karo." Wahi swap ek `while (i < j)` loop me, `O(1)` space ke saath.

**Reflection naye idea ko purane se jodta hai: arrays chapter ka do-index swap loop ek recursion ban jaata hai jisme har frame ek jodi swap karta hai aur beech ka hissa agle frame ko de deta hai.**
