## Samasya

**Har line jodon ka ek code hai: ek small letter aur 1 ya 2 digits ka ek number. Har letter ko utni baar print karo jitna uska number kehta hai. Function `expandWord(s)` likho.**

```text
Input        Output
2            rrrggb
r3g2b1       kkkkkkkkkkkk
k12
```

`r3g2b1` me teen jode hain: `r` 3 baar, `g` 2 baar, `b` 1 baar, to `rrrggb`. `k12` me number baarah hai, to jawab baarah letters `k` hai.

## Samasya samjho

Turant code par mat koodo. Agar pehle ek system se samasya samjhoge, to baad me galti kam hogi.

> **Note:** Interview me code likhne se pehle apne sawaal poochho. Jab string me letters aur numbers mile hon, to poochho ki number kitna lamba ho sakta hai. Ek digit ya kai digits, isse poora loop badal jaata hai.

Chalo statement ko uske **key hisson** me todte hain:

- Hume `t` **codes** milte hain, har line me ek. Har code ek hi word hai, bina spaces ke.
- Code **jodon** ki list hai. Ek joda matlab **ek letter**, phir **uska number**.
- Number **1 se 99** tak hai, isliye usme **1 ya 2 digits** hain. Wo kabhi `0` se shuru nahi hota.
- Har jode ke liye letter ko **number baar** likhte hain, aur jodon ko **kram se** rakhte hain.

Koi logic likhne se pehle, chalo code ka dhaancha likh lete hain jise hum bharenge:

```cpp
string expandWord(const string& s) {
    // walk the code pair by pair,
    // read each number, and add its letter that many times
}
```

Andar ka code abhi nahi pata. Par ye pata hai ki andar kya jaata hai (ek code), bahar kya aata hai (letters ki ek lambi string), aur ye ki mushkil hissa hai aisa number padhna jisme do digits ho sakte hain.

### Code ke baare me sawaal

- Kya code khaali ho sakta hai? **Nahi**. Usme kam se kam ek joda hai.
- Kya number me do digits ho sakte hain? **Haan**, `10` se `99`.
- Kya number `0` ho sakta hai? **Nahi**. Har number kam se kam `1` hai.
- Kya lagaatar do jodon me same letter ho sakta hai? **Haan**, jaise `z9z9`.

### Output ke baare me sawaal

- Ek bead string kitni lambi ho sakti hai? **Zyada se zyada 2000 letters.**
- Kya hamesha kam se kam ek letter hai? **Haan**, kyunki har number kam se kam `1` hai.

Ab input aur output samajh aa gaye. Chalo hal dhoondhte hain.

## Hal tak pahuncho

Pehle kuch examples dekhte hain.

```text
r3g2b1   ->  rrrggb
```

**Kyun ye example?** Sabse aasan case: teen jode, har number ek digit ka. Ye jodon ka kram dikhata hai.

```text
k12      ->  kkkkkkkkkkkk
```

**Kyun ye example?** Do digit ka number. Jo hal sirf ek digit padhta hai wo ek `k` print karta hai aur phir `2` par bhatak jaata hai.

```text
p10o1    ->  ppppppppppo
```

**Kyun ye example?** Number `10` `0` par khatam hota hai, aur aakhir me ek digit wala joda aata hai. Dono jagah chhoti galtiyan dikhti hain.

Haath se hum `p10o1` chalayenge. Isme do digit ka number hai, uske andar ek `0` hai, aur ek aakhri joda hai, to paanch characters me har niyam aa jaata hai.

Kuch observations:

- Joda hamesha **letter se shuru** hota hai. Letter ke baad agle letter ya end tak **sirf digits** aate hain.
- To ek jode ke digits **digits ki ek run** hain, wahi idea jo lesson me barabar letters ki run ka tha: ek index shuru par, doosra jo run chalne tak aage badhta hai.
- Digits ko baayen se daayen padhte hue, har naya digit number ko **das guna plus wo digit** banata hai: `1`, phir `1 × 10 + 0 = 10`.

### Brute force

Pehla idea: language se hi code ko jodon me kaatwa lo. Python me regular expression `([a-z])([0-9]+)` har letter ko uske saare digits ke saath dhoondh leta hai.

```python
pairs = re.findall(r"([a-z])([0-9]+)", s)
return "".join(ch * int(num) for ch, num in pairs)
```

Ye sahi hai. Par ye samasya ka ek asli idea, ek se zyada digit wala number padhna, library call ke andar chhupa deta hai. C++ ya Java me wo hissa tumhe waise bhi khud likhna padega. To chalo wahi likhte hain.

### Optimal

`i` ko abhi wale jode ke **letter** par rakho. `j` ko `i + 1` se tab tak chalao jab tak `s[j]` digit hai, aur chalte-chalte number banao: `num = num * 10 + (s[j] − '0')`. Jab `j` ruke, digits khatam. Letter ko `num` baar jodo, aur agla joda **`j` par** shuru hota hai, to `i = j` karo.

```python
def expand_word(s):
    r = ""
    n = len(s)
    i = 0
    while i < n:
        ch = s[i]
        j = i + 1
        num = 0
        while j < n and "0" <= s[j] <= "9":
            num = num * 10 + (ord(s[j]) - ord("0"))
            j += 1
        r += ch * num
        i = j
    return r
```

`s[j] − '0'` characters chapter wali trick hai: digit `'7'` minus `'0'` number `7` hai.

Chalo ise `p10o1` par haath se chalate hain, index 0 se:

- `i = 0`: `ch = 'p'`, `j = 1`, `num = 0`.
- `j = 1`: `'1'` digit hai. `num = 0 × 10 + 1 = 1`.
- `j = 2`: `'0'` digit hai. `num = 1 × 10 + 0 = 10`.
- `j = 3`: `'o'` digit nahi. Ruko. `p` ko 10 baar jodo. `i = 3`.
- `i = 3`: `ch = 'o'`, `j = 4`: `'1'`, `num = 1`. `j = 5 = n`: ruko, kyunki `j < n` false hai. Ek `o` jodo. `i = 5`.
- `i = 5 = n`: loop khatam. `ppppppppppo` lautao.

> **Note:** Andar wala loop `s[j]` padhne se **pehle** `j < n` jaanchta hai. Aakhri jode ke liye `j` string ke end tak pahunchta hai, aur ye jaanch use end ke baahar padhne se pehle rok deti hai.

Ek galat raasta jo dekhne layak hai: "joda hamesha do characters ka hai, ek letter aur ek digit, to `i` ko 2 se kudao". `k12` par ye `k` ko `1` ke saath padhta hai, phir `2` ko letter maan leta hai. **Seekh: jab kisi hisse me ek se zyada character ho sakte hain, to uski chaudai ka andaaza mat lagao, ek index ko us par chalne do.**

Ek aur galat raasta: "letter tab jodo jab agla letter aaye". Ye natural lagta hai, kyunki tabhi pata chalta hai ki number poora hua. Par aakhri jode ke baad koi agla letter nahi. Jab tak loop ke baad ek aur kadam na jodo, aakhri joda kho jaata hai, aur `k12` ek khaali line print karta hai.

## Code likho

Agar examples aur plan ho gaye, to ye hissa aasan hai. Likhne se pehle kuch sanity checks:

- Kya `num` **har** jode ke liye `0` se shuru hota hai, bahar wale loop ke andar?
- Kya number `num * 10 + digit` se banta hai, `num + digit` se nahi?
- Kya andar wala loop pehle `j < n` jaanchta hai?
- Kya `i`, `j` par kudta hai, taaki agla joda apne letter se shuru ho?

[[code-tabs]]

Dekho ye hissa kitna chhota hai. Asli kaam sochne me tha.

## Jaancho aur seekho

Chalo pehle sample par code ko joda-dar-joda dekhte hain: letter, wo number jo `j` padhta hai, aur badhti hui bead string.

[[visual:expand-compressed-dry-run]]

### Time complexity kya hai?

`i` aur `j` milkar code ka har character ek baar padhte hain, aur jawab ka har letter ek baar likhte hain. To ek code ka kharcha `O(code length + output length)` hai, aur saare codes par Time complexity `O(total input + total output)` hai.

### Space complexity kya hai?

`O(output length)` us bead string ke liye jo hum lautate hain. Aur kuch nahi badhta.

### Dilchasp observations

- Ye lesson wale compression ka **ulta** hai. Wahan `j` barabar letters par chalkar unhe **ginta** tha; yahan `j` digits par chalkar ginti **padhta** hai.
- `num = num * 10 + digit` se hi har language me text se number padha jaata hai. `stoi` aur `Integer.parseInt` andar yahi karte hain.
- Output input se bahut lamba ho sakta hai: `m99` 3 characters ka hai aur 99 deta hai.

### Aam galtiyan

- Har letter ke baad sirf ek digit padhna.
- `num * 10 + digit` ki jagah `num + digit`.
- Joda tabhi likhna jab agla letter aaye, aur aakhri joda kho dena.
- Har naye jode ke liye `num` ko `0` par reset karna bhoolna.

### Hamare tests kaunse edge cases jaanchte hain

Number `1` wala ek joda, sabse bada number `99`, `0` par khatam hone wale numbers, aakhri jode me do digit ka number, paas-paas ke jodon me same letter, saare 26 letters, aur aise codes jinki bead string me theek 2000 letters hain.

### Interview follow-ups

- "Numbers `10^9` jitne bade ho sakte hain." Tab khula word banana bahut lamba hai. Jodon par chalo aur ghatao, jaise `decode-run-pairs` me.
- "Jaancho ki code sahi hai." Har joda letter se shuru ho aur usme kam se kam ek digit ho, aur pehla digit `0` na ho.

**Seekh nayi baat ko purani se jodti hai: jode ke digits bas ek run hain, compression wali do-index walk unhe padhti hai, aur `num * 10 + digit` text ko number banata hai.**
