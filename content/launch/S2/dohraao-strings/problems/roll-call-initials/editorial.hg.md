## Samasya

**Har line 2 ya 3 words ka ek naam hai. Aakhri word capitals me print karo, ek space, aur phir baaki har word ka capital pehla letter, har ek ke baad ek dot.**

```text
Input                  Output
3                      SHARMA R.K.
Rohan Kumar Sharma     NAIR P.
priya nair             VERMA A.R.
AMIT raj VERMA
```

`Rohan Kumar Sharma` me teen words hain, to surname `SHARMA` ko do initials milte hain. `priya nair` me sirf do hain, to `NAIR` ko ek milta hai. Input ka case maayne nahi rakhta: output hamesha capitals me hai.

## Samasya samjho

Turant code par mat koodo. Agar pehle ek system se samasya samjhoge, to baad me galti kam hogi.

> **Note:** Ye revision problem hai, isliye statement auzaar ka naam nahi batata. Auzaar chunna bhi kaam ka hissa hai. Yahan do baatein code tay karti hain: "2 ya 3 words" aur "ek poori line".

Chalo statement ko uske **key hisson** me todte hain:

- `n` wali line ke baad hume `n` naam milte hain, **har line me ek**.
- Naam me **2 ya 3 words** hain. Hum ye maan nahi sakte ki kitne.
- **Aakhri word** surname hai. Ye **capitals me** print hota hai.
- **Baaki har word** ek initial deta hai: uska pehla letter capital me, phir ek dot.

Poora program hum khud likhte hain, to pehle uska dhaancha likh lete hain:

```cpp
int main() {
    // read n, then eat the rest of that line
    // for each of the n lines:
    //     read the whole line and split it into words
    //     the last word, in capitals, is the surname
    //     every word before it gives "first letter in capitals" + "."
    //     print surname, a space, the initials
    return 0;
}
```

### Input ke baare me sawaal

- Naam me kitne words ho sakte hain? **2 ya 3.** To initials ki ginti 1 ya 2 hai.
- Kya word ek hi letter ka ho sakta hai? **Haan**, jaise `A K Das`. Uska initial wahi letter hai.
- Kya case tay hai? **Nahi**. Chhote aur capital letters ka koi bhi mel.
- Kya naam lines ki tarah padhte hain? **Haan**. Words ki ginti har line me badalti hai, to har naam ke liye tay ginti ke words padhna kaam nahi karta.

### Output ke baare me sawaal

- Har naam ki ek line: `SURNAME`, ek space, initials bina spaces ke.
- Kya aakhri initial ke baad bhi dot hai? **Haan**: `R.K.`, `R.K` nahi.

## Hal tak pahuncho

Pehle kuch examples dekhte hain.

```text
Rohan Kumar Sharma   ->  SHARMA R.K.
```

**Kyun ye example?** Poora dhaancha: do initials aur ek surname, pehle se capital pehle letters ke saath.

```text
priya nair   ->  NAIR P.
```

**Kyun ye example?** Sirf do words, aur sab chhote letters. Jo program hamesha teen words padhta hai wo yahan toot jaata hai, aur jo letters waise hi copy karta hai wo `nair p.` print karta hai.

```text
a k das   ->  DAS A.K.
```

**Kyun ye example?** Ek letter wale naam. Initial aur poora word ek hi letter hai, jo jaanchta hai ki hum `word[0]` lete hain, usse zyada nahi.

Kuch observations:

- Hume words ki ginti pehle se nahi chahiye. Agar words par chalein, to **jo aakhri dikhta hai** wo surname hai, aur usse pehle ka har ek initial hai.
- Ginti se bachne ki ek trick: pichhla word yaad rakho. Jab naya word aata hai, to pichhla aakhri nahi tha, to wo ek initial deta hai. Line khatam hone par pichhla word surname hai.
- Letter ko capital banana `'a' ≤ c ≤ 'z'` ke liye `c − 'a' + 'A'` hai, ya `toupper`, wapas `char` me cast karke.

### Brute force

Dono dhaanchon ko do alag cases ki tarah sambhalo:

```python
words = line.split()
if len(words) == 2:
    out.append(words[1].upper() + " " + words[0][0].upper() + ".")
else:
    out.append(words[2].upper() + " " + words[0][0].upper() + "." + words[1][0].upper() + ".")
```

Ye theek 2 ya 3 words ke liye sahi hai. Par har dhaancha haath se likha hai. Agar school kabhi chaar words allow kare, to teesra case jodna padega.

### Optimal

Words par ek baar chalo aur "pichhla word" wala idea lagao:

1. `surname = ""`, `initials = ""`.
2. Har word `w` ke liye: agar `surname` khaali nahi hai, to purana `surname` aakhri word nahi tha, to uska capital pehla letter aur ek dot `initials` me jodo. Phir `surname = w`.
3. Loop ke baad `surname` ko poora capitals banao aur `surname + " " + initials` print karo.

Yahi code 2, 3 ya kitne bhi words ke liye chalta hai. Python me `split()` pehle se list deta hai, to Python code `words[-1]` ko surname leta hai aur usse pehle ke words par loop chalata hai. Idea wahi hai.

Chalo `AMIT raj VERMA` par haath se chalate hain, word 0 se shuru karke:

- Word 0 `AMIT`: `surname` khaali hai, to koi initial nahi. `surname = AMIT`.
- Word 1 `raj`: `surname` `AMIT` hai, to `initials = A.`. `surname = raj`.
- Word 2 `VERMA`: `surname` `raj` hai, to `initials = A.R.`. `surname = VERMA`.
- Line khatam. `VERMA` capitals me `VERMA` hai. `VERMA A.R.` print karo.

> **Note:** C++ me `cin >> n` number ke theek baad ruk jaata hai aur newline input me chhod deta hai. Agla `getline` phir khaali string lautata hai. Loop se pehle line ka ye bacha hissa ek baar khao, ek extra `getline` ya `cin.ignore` se.

Ek galat raasta jo dekhna chahiye: sample dimaag me rakh kar kai log C++ me `cin >> first >> middle >> last;` ya Python me `first, middle, last = line.split()` likhte hain. C++ me doosra naam `priya nair` phir agli line ka `AMIT` apna surname bana leta hai, aur baad ka har naam khisak jaata hai. Python me program error ke saath ruk jaata hai. **Seekh: jab words ki ginti line-dar-line badle, to poori line padho, phir todo.**

## Code likho

Agar examples aur plan ho gaye, to ye hissa aasan hai. Likhne se pehle kuch sanity checks:

- Kya `n` ke baad ka newline khaaya? Haan, loop se pehle.
- Kya har naam `getline` / `nextLine` se padha? Haan.
- Kya har initial capital hai aur uske baad dot hai, aakhri wala bhi? Haan.
- Kya surname letter-dar-letter capitals me badla, C++ me `char` cast ke saath? Haan.

[[code-tabs]]

Dekho ye hissa kitna chhota hai. Asli kaam sochne me tha.

## Jaancho aur seekho

Chalo pehle sample par code ko kadam-kadam chalte dekhte hain: har initial jaise judta hai, aur har poora hua naam.

[[visual:roll-call-initials-dry-run]]

### Time complexity kya hai?

Input ka har character gine-chune baar dekha jaata hai, to Time complexity `O(total length)` hai, jo zyada se zyada 47 characters ke naamon ke liye `O(n)` hai.

### Space complexity kya hai?

Har naam ke liye `O(1)` extra, aur output ka text.

### Dilchasp observations

- "Aakhri word" ke liye words ki ginti nahi chahiye. Pichhla word yaad rakhna kaafi hai.
- Ek hi walk 2 aur 3 words dono sambhalta hai, isliye brute force ke do cases gayab ho jaate hain.
- Input me case maayne nahi rakhta kyunki output use tay kar deta hai.

### Aam galtiyan

- Har naam ke liye theek teen words padhna.
- `cin >> n` ke theek baad khaali `getline`.
- Aakhri initial ke baad dot bhoolna, ya initials ke beech spaces daalna.
- Surname ko capitals ki jagah waise hi print karna jaise type hua.

### Edge cases jo hamare tests jaanchte hain

Sirf 2 words wale aur sirf 3 words wale naam, sab chhote letters, sab capitals, word ke andar mila-jula case, ek letter wale naam, 15 letter wale naam, ek akela naam, aur 10,000 naam.

### Interview follow-ups

- "Kuch naamon me chaar ya zyada words hain." Wahi walk bina badlaav ke chalta hai.
- "Poora first name aur sirf middle initial print karo." Har word ka index rakho, aur index 0 ko alag tareeke se sambhalo.

**Reflection naye idea ko purane se jodta hai: ye naam ke initials wali samasya hai ek aur niyam ke saath, surname, aur "pichhla word" wali trick ek hi loop se dono karwa deti hai.**
