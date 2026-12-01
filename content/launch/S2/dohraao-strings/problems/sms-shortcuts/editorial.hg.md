## Samasya

**Hume `k` shortcuts unke full forms ke saath milte hain, aur ek message line. Message dobara print karna hai, jisme har wo word jo theek ek shortcut hai, uske full form se badla ho. Lambe words ke hisse kabhi nahi badalte.**

```text
Input                                   Output
3                                       good-morning sir you sent the update on gmail take-care
gm good-morning
u you
tc take-care
gm sir u sent the update on gmail tc
```

Words `gm`, `u` aur `tc` shortcuts hain, isliye badalte hain. Words `update` aur `gmail` me shortcut ke letters hain, par wo shortcuts nahi hain, isliye waise hi rehte hain.

## Samasya samjho

Turant code par mat koodo. Agar pehle ek system se samasya samjhoge, to baad me galti kam hogi.

> **Note:** Ye revision problem hai, isliye statement auzaar ka naam nahi batata. Auzaar chunna bhi kaam ka hissa hai. Yahan "whole word" aur "exactly" shabd hi ishaara hain.

Chalo statement ko uske **key hisson** me todte hain:

- Pehle ek **dictionary**: `k` lines, har ek me ek **shortcut** aur uska **full form**.
- Phir **ek message line** lowercase words ki, **single spaces** ke saath.
- Word tabhi badalta hai jab wo kisi shortcut ke **bilkul barabar** ho. Barabar matlab wahi length aur wahi letters.
- Output words ka **kram** wahi rakhta hai aur unke beech **single spaces** daalta hai.

Poora program hum khud likhte hain, to pehle uska dhaancha likh lete hain:

```cpp
int main() {
    // read k, then k pairs: shorts[i] and fulls[i]
    // eat the end of the last pair's line, then read the message line
    // for each word of the message:
    //     compare it with every shortcut; if one is equal, write its full form
    //     otherwise write the word itself
    // print the pieces with single spaces
    return 0;
}
```

### Input ke baare me sawaal

- Kitne shortcuts? **Zyada se zyada 50**. Har word ke liye sab par loop sasta hai.
- Kya do shortcuts ek jaise ho sakte hain? **Nahi**. To kisi word se zyada se zyada ek shortcut milta hai.
- Kya message me double spaces ya kinaaron par spaces ho sakte hain? **Nahi**. Sirf single spaces, aur line letter se shuru aur khatam hoti hai.
- Kya message poori line ki tarah padhte hain? **Haan**. Ye input ki aakhri line hai.

### Output ke baare me sawaal

- Ek line: badle hue words ke saath message.
- Kya full form me space ho sakta hai? **Nahi**. Usme hyphen ho sakte hain, jaise `take-care`, to har piece phir bhi ek word hai.

## Hal tak pahuncho

Pehle kuch examples dekhte hain.

```text
shortcut: gm good-morning      message: gm sir      ->  good-morning sir
```

**Kyun ye example?** Ye seedha case hai. Ek word shortcut hai, ek nahi.

```text
shortcut: gm good-morning      message: my gmail id      ->  my gmail id
```

**Kyun ye example?** `gmail`, `gm` se shuru hota hai. Text search use iske andar `gm` dhoondh lega, par word shortcut nahi hai. Kuch nahi badalta.

```text
shortcuts: ok okay, brb be-right-back      message: okay ok brb ok brbb
        ->  okay okay be-right-back okay brbb
```

**Kyun ye example?** `okay` pehle se full form hai aur waisa hi rehta hai. `ok` do baar aata hai aur dono baar badalta hai. `brbb`, `brb` se ek letter lamba hai, to wo alag word hai.

Kuch observations:

- Message **words** se bana hai, aur har faisla ek poore word ke baare me hai. Isliye pehle line ko words me todo, aur words ki tulna karo, letters ki nahi.
- C++ me `==` ya Java me `equals` se do strings ki tulna **length aur har letter** jaanchti hai. Yahi to hai "poora word shortcut hai".
- Sirf 50 shortcuts ke saath kuch chaalaak nahi chahiye: har word ke liye `k` shortcuts par ek loop.

### Brute force

Sabse seedha idea: har shortcut ke liye poora message chalo aur jo words usse milte hain unhe badlo. Badle hue word ko done mark karna padega, taaki baad wala shortcut use dobara na chhue.

```python
for short, full in pairs:
    for j in range(len(words)):
        if not done[j] and words[j] == short:
            words[j] = full
            done[j] = True
```

Ye sahi hai. Ye message ko `k` baar chalta hai, jo yahan theek hai, par isme extra `done` array chahiye aur use bhoolna aasan hai.

### Optimal

Loops ko ulat do. Message ko **ek baar** chalo. Har word ke liye `k` shortcuts dekho. Agar koi barabar hai, to piece uska full form hai; koi barabar nahi, to piece wahi word hai. Ek chhota function ise saaf rakhta hai:

```python
def expand_word(w, shorts, fulls):
    for i in range(len(shorts)):
        if w == shorts[i]:
            return fulls[i]
    return w
```

Har word ek hi baar dekha jaata hai, to kuch bhi do baar nahi badal sakta.

Chalo pehle sample par haath se chalate hain, word 0 se shuru karke:

- Word 0 `gm` hai. Ye `shorts[0]` ke barabar hai, to piece `good-morning` hai.
- Word 1 `sir` hai. Koi shortcut barabar nahi, to piece `sir` hai.
- Word 2 `u` hai. Ye `shorts[1]` ke barabar hai, to piece `you` hai.
- Words 3 aur 4 `sent` aur `the` hain. Waise hi rehte hain.
- Word 5 `update` hai. Ye `u` ke barabar nahi: lengths alag hain. Waisa hi rehta hai.
- Words 6 aur 7 `on` aur `gmail` hain. Waise hi rehte hain.
- Word 8 `tc` hai. Piece `take-care` hai.

Single spaces se jodne par yahi expected output hai.

> **Note:** Java me `w == shorts[i]` do **references** ki tulna karta hai: kya ye ek hi object hain? Input se padha word hamesha naya object hota hai, to barabar letters par bhi `==` false hai. `w.equals(shorts[i])` likho.

Ek galat raasta jo dekhna chahiye: kai log poore message par "find and replace" uthate hain, jaise `message.replace("gm", "good-morning")`. Ye chhota hai, aur seedha example pass kar leta hai. Par ye `gmail` ko bhi `good-morningail` bana deta hai, aur shortcut `u`, `update` ko `youpdate` bana deta hai. **Seekh: jab statement "word" kahe, to words ke saath kaam karo. Text search ko nahi pata ki word kahan shuru aur khatam hota hai.**

## Code likho

Agar examples aur plan ho gaye, to ye hissa aasan hai. Likhne se pehle kuch sanity checks:

- `cin >> k` aur pairs ke baad, kya `getline` se pehle aakhri pair ki line ka bacha hissa khaaya? Haan. Warna `getline` khaali string deta hai.
- Kya C++ me `==` aur Java me `equals` se tulna ki? Haan.
- Kya output `+=` ya `StringBuilder` se banaya, har baar nayi string se nahi? Haan.
- Kya space sirf pieces ke **beech** hai, aakhri ke baad nahi? Haan, ek `first` flag se.

[[code-tabs]]

Dekho ye hissa kitna chhota hai. Asli kaam sochne me tha.

## Jaancho aur seekho

Chalo pehle sample par code ko word-dar-word chalte dekhte hain: har word kya banta hai aur jawab kaise badhta hai.

[[visual:sms-shortcuts-dry-run]]

### Time complexity kya hai?

Har word zyada se zyada `k` shortcuts se milaya jaata hai, aur ek tulna kuch hi letters dekhti hai, to `w` words ke liye Time complexity `O(w · k)` hai, aur length `L` ka message padhne me `O(L)`. `k ≤ 50` ke saath ye zyada se zyada kuch million letter checks hain.

### Space complexity kya hai?

Message aur output ke liye `O(L)`, aur dictionary ke liye `O(k)`.

### Dilchasp observations

- Tareeka hai "words me todo, phir har word par faisla". Yahi dhaancha kai line problems hal karta hai.
- Barabar strings matlab barabar length aur barabar letters. Prefix ka milna barabari nahi hai.
- "Har shortcut ke liye, har word" ko "har word ke liye, har shortcut" banane se `done` array ki zaroorat khatam ho gayi.

### Aam galtiyan

- Find-and-replace se lambe words ke andar ka text badal dena.
- Java me strings par `==`.
- Aakhri pair ke baad newline khaana bhoolna, jisse message khaali padha jaata hai.
- Aakhri word ke baad space.

### Edge cases jo hamare tests jaanchte hain

Aisa message jisme koi shortcut nahi, aisa message jisme har word shortcut hai, shortcuts jo ek doosre ke prefix hain (`u`, `ur`, `urs`), words jinke beech ya ant me shortcut chhupa hai, ek word ka message, 50 shortcuts ki sabse badi dictionary, aur 50,000 characters ka message.

### Interview follow-ups

- "Agar `10^5` shortcuts hote to?" Har word ke liye sab par loop bahut dheema hai. Shortcuts ko sort karke search karna, ya hash map, ise theek karta hai; dono aage ke stages me aate hain.
- "Agar full forms me doosre shortcuts ho sakte to?" Hum phir bhi har asli word ko ek hi baar badalte hain. Code se pehle ye niyam bolkar pakka karo.

**Reflection naye idea ko purane se jodta hai: ye string patterns chapter ka word todne wala pattern hai, aur har word ka faisla strings basics ka barabari wala niyam karta hai.**
