## Samasya

**Dono case ke letters, digits, spaces aur punctuation wali ek poori line. Agar har letter `a` se `z` usme aata hai to `YES` print karo, warna gaayab letters ki ginti. Function `countMissing(line)` likho.**

```text
Input           Output
Hello, Holi!    21
```

Line ke letters hain `h`, `e`, `l`, `o`, `i`: 5 alag letters. `H` aur `h` ek hi letter hain, aur `l` ek baar gina jaata hai. To `26 − 5 = 21` letters gaayab hain.

## Samasya samjho

Turant code par mat koodo. Agar pehle ek system se samasya samjhoge, to baad me galti kam hogi.

> **Note:** Interview me code likhne se pehle apne sawaal poochho. Text ke saath pehle sawaal hamesha ye hain: kya case maayne rakhta hai, aur un characters ka kya jo letters nahi hain?

Chalo statement ko uske **key hisson** me todte hain:

- Hume **ek poori line** milti hai, spaces ke saath. Poori line padhni hai, ek word nahi.
- Line me **small aur capital** letters, **digits**, **spaces** aur **punctuation** ho sakte hain.
- Capital aur uska small letter **ek hi letter** hain.
- Hume jaanna hai ki **26 letters** me se kaunse **kam se kam ek baar** aate hain.
- Saare 26 aate hain: `YES` print karo. Warna: **kitne gaayab hain** wo print karo.

Koi logic likhne se pehle, chalo code ka dhaancha likh lete hain jise hum bharenge:

```cpp
int countMissing(const string& line) {
    // remember which letters were seen,
    // and return 26 minus the number of different letters
}
```

Andar ka code abhi nahi pata. Par ye pata hai ki andar kya jaata hai (ek line), bahar kya aata hai (0 se 26 tak ek number), aur ye ki number 0 hone par program `YES` print karta hai.

### Line ke baare me sawaal

- Kya usme spaces ho sakte hain? **Haan**. Isliye C++ me `getline` aur Java me `readLine` se padho.
- Kya usme capital letters ho sakte hain? **Haan**, aur wo gine jaate hain.
- Kya usme koi letter hi na ho? **Haan**. Tab 26 gaayab hain.
- Kitni lambi? **10^5 characters tak.**

### Output ke baare me sawaal

- Sabse chhota jawab? **0**, jo `YES` ki tarah print hota hai. Sabse bada? **26**.
- Kya 10 baar aane wala letter 10 baar gina jaata hai? **Nahi**. Ek baar.

Ab input aur output samajh aa gaye. Chalo hal dhoondhte hain.

## Hal tak pahuncho

Pehle kuch examples dekhte hain.

```text
Hello, Holi!                      ->  21
```

**Kyun ye example?** Isme capital aur small `h` hai, chaar baar aane wala ek letter, aur punctuation. Teeno niyam baarah characters me aa jaate hain.

```text
ABCDEFGHIJKLMNOPQRSTUVWXYZ        ->  YES
```

**Kyun ye example?** Sirf capitals. Jo jaanch sirf `a` se `z` dekhti hai wo kehti hai ki 26 gaayab hain.

```text
aaaaaaaaaaaaaaaaaaaaaaaaaaaaaa    ->  25
```

**Kyun ye example?** Tees letters, par sirf ek alag letter. "Kam se kam 26 letters" aur "saare 26 letters" ek baat nahi.

Haath se hum `Hello, Holi!` chalayenge. Ye chhota hai, aur isme har jaal hai.

Kuch observations:

- Har letter ke liye hume bas **haan ya nahi** chahiye: dekha ya nahi dekha. To 26 boxes kaafi hain, jaise pehle wale count arrays.
- Letter ko **sirf pehli baar** ginna hai jab uska box bharta hai. Tab ginti **alag** letters ki ginti hai.
- `ch − 'a'` lagane se pehle character small letter hona chahiye. Capital ko pehle small letter me badlo, aur baaki sab chhod do.

### Brute force

Pehla idea: poori line ko small banao, phir 26 me se har letter ke liye poochho ki wo line me hai ya nahi.

```python
low = line.lower()
missing = sum(1 for ch in "abcdefghijklmnopqrstuvwxyz" if ch not in low)
```

Ye sahi hai. Par har `in` line par chalta hai, to hum 26 baar tak chalte hain, aur line ki ek doosri copy rakhte hain. C++ ya Java me ye do nested loops honge. Ek walk kaafi hai.

### Optimal

26 boxes `seen` ke saath line par ek baar chalo. Har character ke liye: agar wo capital hai, use small letter banao (`ch − 'A' + 'a'`); agar ab wo small letter nahi, chhod do; warna box `c = ch − 'a'` dekho. Agar box abhi khaali hai, use bharo aur `found` me 1 jodo. End me `26 − found` letters gaayab hain.

```python
def count_missing(line):
    seen = [False] * 26
    found = 0
    for i in range(len(line)):
        ch = line[i]
        if "A" <= ch <= "Z":
            ch = chr(ord(ch) - ord("A") + ord("a"))
        if "a" <= ch <= "z":
            c = ord(ch) - ord("a")
            if not seen[c]:
                seen[c] = True
                found += 1
    return 26 - found
```

Chalo ise `Hello, Holi!` par haath se chalate hain, index 0 se:

- `i = 0`: `'H'` ban jaata hai `'h'`, box 7 khaali hai. Bharo, `found = 1`.
- `i = 1`: `'e'`, box 4 khaali. `found = 2`.
- `i = 2`: `'l'`, box 11 khaali. `found = 3`. `i = 3`: `'l'` phir se, box 11 bhara. Kuch nahi.
- `i = 4`: `'o'`, box 14 khaali. `found = 4`.
- `i = 5`, `6`: `','` aur `' '` letters nahi. Chhodo.
- `i = 7`: `'H'` ban jaata hai `'h'`, box 7 bhara hai. Kuch nahi. `i = 8`: `'o'`, bhara. `i = 9`: `'l'`, bhara.
- `i = 10`: `'i'`, box 8 khaali. `found = 5`. `i = 11`: `'!'`, chhodo.
- `26 − 5 = 21` lautao.

> **Note:** Jaanchon ka kram maayne rakhta hai. Pehle capital ko small letter banao, phir poochho "kya ye small letter hai?". Agar space ke liye `ch − 'a'` nikaaloge to `32 − 97 = −65` milta hai, aur `seen[−65]` C++ ya Java me crash karta hai.

Ek galat raasta jo dekhne layak hai: "letters gino, aur agar wo kam se kam 26 hain to line poori hai". `aaaaaaaaaaaaaaaaaaaaaaaaaaaaaa` par ye ek letter wali line ke liye `YES` kehta hai. **Seekh: jab sawaal "kitne alag" ho, to cheez ko sirf pehli baar dekhne par gino.**

Ek aur chook: capitals bhool jaana. Tab `Hello, Holi!` apna `h` kho deta aur 22 print karta.

## Code likho

Agar examples aur plan ho gaye, to ye hissa aasan hai. Likhne se pehle kuch sanity checks:

- Kya hum `getline` ya `readLine` se **poori line** padhte hain?
- Kya letter wali jaanch se **pehle** capital ko small banaya jaata hai?
- Kya `seen` me index lagane se pehle har non-letter chhoda jaata hai?
- Kya `found` sirf tab badhta hai jab box khaali tha?

[[code-tabs]]

Dekho ye hissa kitna chhota hai. Asli kaam sochne me tha.

## Jaancho aur seekho

Chalo pehle sample par code ko dekhte hain: har baar jab naya letter apna box bharta hai, aur badhta hua `found`.

[[visual:pangram-dry-run]]

### Time complexity kya hai?

Har character ko ek baar dekhte hain aur uske liye `O(1)` kaam karte hain, to `n` characters ki line ke liye Time complexity `O(n)` hai.

### Space complexity kya hai?

`O(1)` extra: 26 boxes aur ek counter, line kitni bhi lambi ho.

### Dilchasp observations

- Boxes letters ka ek chhota sa set hain. "Kitne alag?" matlab kitne boxes bhare.
- Pehle case badalne se 52 tarah ke letters ke liye 26 boxes ka ek set kaafi hai.
- `found` 26 ho jaaye to hum jaldi ruk sakte the, par walk pehle se `O(n)` hai.

### Aam galtiyan

- `H` aur `h` ko alag letters maanna.
- Repeats ginna, aur total ko 26 se jaanchna.
- Spaces, digits ya punctuation par `ch − 'a'` lagana.
- `cin >> s` se line ka sirf pehla word padhna.

### Hamare tests kaunse edge cases jaanchte hain

Ek letter aur ek punctuation mark ki line, theek 26 letters, sirf capitals, 30 baar repeat hua ek letter, sirf digits aur punctuation, ek gaayab letter ke saath mixed case, aur `10^5` characters ki lines har letter ke saath aur uske bina.

### Interview follow-ups

- "Gaayab letters print karo." Boxes par 0 se 25 tak chalo aur jahan `seen[c]` false hai wahan `'a' + c` print karo.
- "Kya ye aisa pangram hai jisme har letter theek ek baar aata hai?" Mark karne ki jagah gino, aur jaancho ki har ginti 1 hai.

**Seekh nayi baat ko purani se jodti hai: counting wale 26 boxes haan/nahi table ban jaate hain, aur index lagane se pehle do chhote kadam, case badalna aur non-letters chhodna, ise har line ke liye safe bana dete hain.**
