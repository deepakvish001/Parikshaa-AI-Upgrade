## Samasya

**Hume chat ki ek line milti hai. Use aise print karna hai ki spaces ki har run ek space ban jaaye aur har capital letter chhota ho jaaye. Digits aur punctuation nahi badalte.**

```text
Input                                  Output
Kal   CLASS  at 9AM, Bring  NOTES!     kal class at 9am, bring notes!
```

`Kal` ke baad ke teen spaces ek ban jaate hain, aur `CLASS` aur `Bring` ke baad ke do bhi. `CLASS`, `AM`, `B` aur `NOTES` chhote ho jaate hain. Comma, `!` aur digit `9` waise hi rehte hain.

## Samasya samjho

Turant code par mat koodo. Agar pehle ek system se samasya samjhoge, to baad me galti kam hogi.

> **Note:** Ye revision problem hai, isliye statement auzaar ka naam nahi batata. Auzaar chunna bhi kaam ka hissa hai. Yahan ek hi sentence me do niyam chhupe hain: spacing ka niyam aur case ka niyam. Ek-ek karke sambhalo.

Chalo statement ko uske **key hisson** me todte hain:

- Input **ek poori line** hai, to use `getline` / `nextLine` se padhte hain, pehle number ke saath word-dar-word nahi.
- Words ke beech **ek ya zyada spaces** ho sakte hain. Output me **theek ek** hai.
- **Sirf capital letters** badalte hain. Digit ya `!` letter nahi hai aur waisa hi rehna chahiye.
- "Word" matlab **bina space wale characters** ka koi bhi group: `9AM,` ek word hai.

Poora program hum khud likhte hain, to pehle uska dhaancha likh lete hain:

```cpp
int main() {
    // read the whole line
    // split it into words; a run of spaces is one gap
    // for each word: turn every 'A'..'Z' into its small letter
    // print the words with one space between them
    return 0;
}
```

### Input ke baare me sawaal

- Kya line space se shuru ya khatam ho sakti hai? **Nahi**. To pehla aur aakhri character words ka hissa hain.
- Kya tab jaise doosre khaali characters ho sakte hain? **Nahi**. Sirf printable characters aur spaces.
- Line kitni lambi ho sakti hai? **2·10^5 characters tak.** Ek walk theek hai; har character par line ki copy nahi.
- Kya line me ek bhi letter na ho, aisa ho sakta hai? **Haan**, jaise `100% :)`. Wo bhi single spaces ke saath print hoti hai.

### Output ke baare me sawaal

- Ek line. Words ke beech single spaces, kinaaron par koi space nahi.
- Chhote letters chhote rehte hain; capitals chhote bante hain; aur kuch nahi badalta.

## Hal tak pahuncho

Pehle kuch examples dekhte hain.

```text
Kal   CLASS  at 9AM, Bring  NOTES!   ->  kal class at 9am, bring notes!
```

**Kyun ye example?** Isme dono niyam hain: 2 aur 3 spaces ki runs, aur word ki har jagah par capitals.

```text
Hello!!!    Party@Raju's   HOUSE :)   ->  hello!!! party@raju's house :)
```

**Kyun ye example?** Words ke andar aur ant me punctuation, `@` aur `'` samet. Code ko sirf letters chhoone hain.

```text
NOSPACEATALL   ->  nospaceatall
```

**Kyun ye example?** Ek word, koi gap nahi. Jo program kam se kam ek space maan kar chalta hai, use bhi chalna chahiye.

Kuch observations:

- "Spaces ki kisi bhi run" par todne se theek words milte hain. `cin >> w`, `stringstream` ya `StringTokenizer` pehle se yahi karte hain.
- Phir words ko ek space se jodne par spacing ka niyam muft me mil jaata hai.
- Chhote aur capital letters me 32 ka fark hai: `c − 'A' + 'a'` capital ko uske chhote letter me badalta hai. Ise sirf tab lagate hain jab `'A' ≤ c ≤ 'Z'`.

### Brute force

Spaces ke liye sabse seedha idea: jab tak line me lagatar do spaces hain, unhe ek se badlo.

```python
while "  " in s:
    s = s.replace("  ", " ")
```

Phir har capital ko chhota karo. Ye sahi hai. Par har pass poori line copy karta hai, aur lambi runs par kai pass lagte hain. Ye line ka asli dhaancha bhi chhupa deta hai, jo hai "words aur gaps".

### Optimal

Line padho, use words me todo, har word ke letters badlo, aur single spaces se jodo:

1. `getline(cin, line)`.
2. `stringstream ss(line)`, phir `while (ss >> w)`: har `w` ek word hai, pehle ka gap kitna bhi ho.
3. `w` me har `c` jiske liye `'A' ≤ c ≤ 'Z'`, `c − 'A' + 'a'` ban jaata hai.
4. `w` ko output me jodo, pehle ek space ke saath, agar wo pehla word nahi hai.

Chalo pehle sample par haath se chalate hain, word 0 se shuru karke:

- Word 0 `Kal` hai: `K` banta hai `k`, to `kal`.
- Word 1 `CLASS` hai (pehle ke teen spaces chhoot jaate hain): `class`.
- Word 2 `at` hai: koi capital nahi, `at` hi rehta hai.
- Word 3 `9AM,` hai: `9` aur `,` rehte hain, `A` aur `M` chhote bante hain, to `9am,`.
- Word 4 `Bring` hai: `bring`. Word 5 `NOTES!` hai: `notes!`.

Single spaces se jodne par: `kal class at 9am, bring notes!`.

> **Note:** Java me `line.split(" ")` runs ko nahi chhodta. `"a  b".split(" ")` deta hai `["a", "", "b"]`, extra space ke liye ek khaali piece ke saath. Un pieces ko `" "` se jodne par double space wapas aa jaata hai. `StringTokenizer` use karo, ya khaali pieces chhod do.

Ek galat raasta jo dekhna chahiye: title case wale lesson me har word ka **pehla** letter khaas tha, aur wahi code dobara use karke sirf `w[0]` badalne ka mann karta hai. Tab `CLASS` banta hai `cLASS`. **Seekh: padho ki niyam kin characters ki baat karta hai. Yahan har capital letter ki, pehle wale ki nahi.**

## Code likho

Agar examples aur plan ho gaye, to ye hissa aasan hai. Likhne se pehle kuch sanity checks:

- Kya poori line, spaces samet, padhi? Haan, `getline` / `nextLine` se.
- Kya sirf `'A'..'Z'` badle? Haan, digits aur punctuation ko chhoda nahi.
- C++ me kya arithmetic ke baad wapas `char` me cast kiya? Haan.
- Kya output `+=` / `StringBuilder` se bana aur ek baar print hua? Haan, line `2·10^5` characters ki ho sakti hai.

[[code-tabs]]

Dekho ye hissa kitna chhota hai. Asli kaam sochne me tha.

## Jaancho aur seekho

Chalo pehle sample par code ko word-dar-word chalte dekhte hain: har word aur uske chhote kiye letters.

[[visual:chat-cleaner-dry-run]]

### Time complexity kya hai?

Har character ek baar split padhta hai aur ek baar letter loop, to length `L` ki line ke liye Time complexity `O(L)` hai.

### Space complexity kya hai?

Line aur output ke liye `O(L)`.

### Dilchasp observations

- "Spacing ko barabar karo" wahi hai jo "words me todo aur ek space se jodo".
- Lowercase karna ek check aur characters chapter ka `− 'A' + 'a'` shift hai.
- Dono niyam ek doosre ko nahi chhoote, to unhe kisi bhi kram me laga sakte hain.

### Aam galtiyan

- Spaces ki runs rakh dena, jaise Java `split(" ")` se.
- `tolower` ki jagah `toupper` lagana, ya har word ka sirf pehla letter chhota karna.
- Har character par `+ 32` lagakar digits ya punctuation badal dena.
- Jawab `s = s + c` se banana, jo har baar poori string copy karta hai.

### Edge cases jo hamare tests jaanchte hain

Ek word aur bina space wali line, pehle se single spaces wali line, 60 tak spaces ki runs, bina kisi letter ki line, poori capitals wali line, har printable punctuation mark, aur `2·10^5` characters ki line.

### Interview follow-ups

- "Agar line spaces se shuru ya khatam ho sakti to?" Todna unhe pehle se chhod deta hai, to wahi code chalta hai.
- "Har sentence ka pehla letter capital rakho." Yaad rakho ki pichhla word `.`, `!` ya `?` par khatam hua ya nahi.

**Reflection naye idea ko purane se jodta hai: ye word todne ka pattern aur case shift hai, method table ki do rows ek saath.**
