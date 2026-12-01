## Samasya

**Hume har ghante ka paani ka level milta hai. Function `longestSameRun(a)` ke andar, ek walk me, hume barabar padosi readings ka sabse lamba block dhoondhna hai aur uski length aur value lautani hai, tie par pehla block.**

```text
Input                  Output
9                      3 7
4 4 7 7 7 -2 -2 -2 5
```

Blocks hain `4 4` (length 2), `7 7 7` (length 3), `-2 -2 -2` (length 3) aur `5` (length 1). Do blocks ki length sabse lambi, 3, hai. `7` ka block pehle aata hai, isliye jawab `3 7` hai.

## Samasya samjho

Turant code par mat koodo. Agar pehle ek system se samasya samjhoge, to baad me galti kam hogi.

> **Note:** Interview me code likhne se pehle apne sawaal poochho. Is samasya me teen chhote niyam hain (block kya hai, tie par kya hota hai, aur list kahan khatam hoti hai), aur har ek wo jagah hai jahan code galat hota hai.

Chalo statement ko uske **key hisson** me todte hain:

- Hume `n` milta hai aur phir `n` **readings**, samay ke kram me.
- **Block** **paas-paas wale** boxes ka group hai jinme **same** value ho. Use kisi bhi taraf aur lamba nahi kiya ja sakta.
- Har box **theek ek** block ka hissa hai. Jo box dono padosiyon se alag ho, wo length 1 ka block hai.
- Hume **sabse lamba** block chahiye: uski **length** aur uski **value**. Dono zaroori hain; sirf value kaafi nahi.
- Length me **tie** ho to jo block **pehle** aata hai wo jeetta hai.
- Ye **ek walk** me karna hai, abhi ke block ke ek counter ke saath.

Koi logic likhne se pehle, chalo code ka dhaancha likh lete hain jise hum bharenge:

```cpp
struct RunInfo {
    int length;
    int value;
};

RunInfo longestSameRun(const vector<int>& a) {
    // walk once, count the current block, remember the best block
    return {bestLen, bestVal};
}
```

Loop abhi nahi pata. Par ye pata hai ki bahar kya aata hai: do fields wala ek chhota record, wahi idea jaise function se ek pair lautana. Aur variables ka andaaza abhi se laga sakte hain: ek abhi ke block ke liye, do best block ke liye.

### List ke baare me sawaal

- Kya list khaali ho sakti hai? **Nahi**. Kam se kam 1 reading hoti hai.
- Kitni lambi ho sakti hai? **10^5 readings tak.**
- Kya poori list ek hi block ho sakti hai? **Haan**, agar har reading same ho.
- Kya har block length 1 ka ho sakta hai? **Haan**, agar koi do padosi barabar na hon.

### Readings ke baare me sawaal

- Kya reading negative ho sakti hai? **Haan**. Danger mark ke neeche.
- Kitni badi? **-10^9 se 10^9 tak.** `int` ise rakh leta hai, aur hum readings kabhi jodte nahi, sirf compare karte hain.
- Kya hum readings ko "bada" ke liye compare karte hain? **Nahi**. Sirf **barabar** ke liye. Value ka size yahan bilkul maayne nahi rakhta.

### Shabdon ke baare me sawaal

- `5 5 3 5 5` me `5` ka ek block hai ya do? **Do**. `3` unhe tod deta hai. Door-door ki barabar values block nahi hain.
- Kya block ki value tie tay karti hai? **Nahi**. Sirf jagah: pehla block jeetta hai, chahe baad wale block ki value chhoti ho ya badi.

> **Note:** "Kya poori list ek block ho sakti hai?" bewakoofi bhara sawaal lagta hai. Hai nahi. Poori list wala block loop ke andar kabhi "khatam" nahi hota, aur theek wahin ek aam bug chhupa hai.

### Output ke baare me sawaal

- Sabse chhoti mumkin length? **1**: har reading kam se kam 1 ka block banati hai.
- Sabse badi mumkin length? **n**: saari readings barabar.
- Kya jawab hamesha hota hai? **Haan**, kyunki `n >= 1`.

Ab input aur output samajh aa gaye. Chalo hal dhoondhte hain.

## Hal tak pahuncho

Pehle kuch examples dekhte hain.

```text
4 4 7 7 7 -2 -2 -2 5      ->  3 7
```

**Kyun ye example?** Isme length 2, 3, 3 aur 1 ke blocks hain, sabse lambe ke liye tie hai, negative values hain, aur aakhri block length 1 ka hai. Zyaadatar niyam ek hi line me dikh jaate hain.

```text
-1000000000 3 3 3 3 3     ->  5 3
```

**Kyun ye example?** Sabse lamba block list ke **bilkul aakhir** me hai. Jo loop block ko sirf tab compare karta hai jab alag value aaye, wo ise kabhi compare nahi karta.

```text
8                         ->  1 8
```

**Kyun ye example?** Ek reading length 1 ka ek block hai. Loop nahi chalta, isliye shuruaati values hi pehle se jawab honi chahiye.

```text
5 5 3 5 5                 ->  2 5
```

**Kyun ye example?** Ek hi value do alag blocks banati hai. Agar saare `5` ek saath ginte to `4` kehte, jo counting wali samasya hai, ye nahi.

Hand run ke liye hum pehla example lenge. Nau readings aur chaar blocks har niyam dekhne ke liye kaafi kadam dete hain, aur ye phir bhi dimaag me aa jaata hai.

Kuch observations:

- Block tab **badhta** hai jab box **theek pichhle** box ke barabar ho: `a[i] == a[i - 1]`. Yaani comparison padosi se hai, na block ki shuruaat se, na best value se.
- Block tab **khatam** hota hai jab box pichhle se alag ho. Wahi box **naye block ka pehla box** hai, isliye naye block ki length pehle se `1` hai.
- Har box theek ek block ka hissa hai, isliye agar boxes par ek baar chalein, to har block ek baar dikhta hai.
- Kam se kam `O(n)`: sabse lamba block kahin bhi ho sakta hai, isliye har box dekhna padega.

### Brute force

Sabse seedha idea: har box ko block ki shuruaat maan kar aazmao. Shuruaati box se aage chalo jab tak agli reading same rahe, aur length naapo. Sabse lamba rakho, strict `>` ke saath taaki tie par pehla rahe.

```python
best_len, best_val = 0, None
for start in range(n):
    end = start
    while end + 1 < n and level[end + 1] == level[start]:
        end += 1
    length = end - start + 1
    if length > best_len:
        best_len, best_val = length, level[start]
```

Chalo `4 4 7 7 7 -2 -2 -2 5` par haath se ginte hain, index 0 se shuru karke. Start `0`: `4 4`, length 2, ab tak ka best. Start `1`: `4`, length 1. Start `2`: `7 7 7`, length 3, naya best. Starts `3` aur `4` usi block ke andar hain aur 2 aur 1 dete hain. Start `5`: `-2 -2 -2`, length 3, tie, aur `3 > 3` galat hai, isliye `7` rehta hai. Baaki chhote hain. Jawab `3 7` hai.

Ye sahi hai, kyunki har block apne pehle box se naapa jaata hai. Par kaam dekho. Jab har reading barabar ho, start `0` `n - 1` kadam chalta hai, start `1` `n - 2` kadam, aur aise hi. Ye lagbhag `n * n / 2` kadam hain: `10^5` readings ke liye `5·10^9`. Bahut dheema.

Ye dheema kyun hai? Ye ek hi block ko baar-baar naapta hai, uske andar ke har box se. Chalo tez hone ke aam tareeke dekhte hain:

- `O(n log n)` ka matlab aksar sorting hai. Par sorting un barabar values ko saath le aayegi jo padosi nahi hain, aur blocks ko bigaad degi. Nahi.
- `O(n)` ka matlab ek walk aur har box par `O(1)` kaam. Har box ek block me hai, to agar har box apne block ki length me sirf **1 jode**, to kaam ek walk me ho jaata hai.

To lakshya ek walk hai, aur brute force batata hai ki kya rakhna hai: jis block me abhi hain uski length.

### Optimal

Hum teen variables rakhte hain:

- `cur`: us block ki length jo **box `i` par khatam** hota hai;
- `bestLen` aur `bestVal`: ab tak ka sabse lamba block aur uski value.

Box 0 par sirf ek block hai, akela `a[0]`: `cur = 1`, `bestLen = 1`, `bestVal = a[0]`. Phir har `i` ke liye `1` se:

1. Agar `a[i] == a[i - 1]`, to block aage badhta hai: `cur += 1`.
2. Warna **box `i` par** naya block shuru hota hai: `cur = 1`.
3. Agar `cur > bestLen`, to `i` par khatam hone wala block naya best hai: `bestLen = cur`, `bestVal = a[i]`.

Niyam 3 **har** kadam par chalta hai, sirf block khatam hone par nahi. Yahi mukhya chunaav hai, aur abhi dekhenge kyun.

```python
def longest_same_run(a):
    best_len = 1
    best_val = a[0]
    cur = 1
    for i in range(1, len(a)):
        if a[i] == a[i - 1]:
            cur += 1
        else:
            cur = 1
        if cur > best_len:
            best_len = cur
            best_val = a[i]
    return best_len, best_val
```

Chalo `4 4 7 7 7 -2 -2 -2 5` par haath se chalate hain, index 0 se shuru karke:

- `i = 0`: `cur = 1`, `bestLen = 1`, `bestVal = 4`.
- `i = 1`: `4 == 4`, `cur = 2`. `2 > 1`, isliye `bestLen = 2`, `bestVal = 4`.
- `i = 2`: `7 != 4`, naya block, `cur = 1`. `1 > 2`? Nahi.
- `i = 3`: `7 == 7`, `cur = 2`. `2 > 2`? Nahi.
- `i = 4`: `7 == 7`, `cur = 3`. `3 > 2`, isliye `bestLen = 3`, `bestVal = 7`.
- `i = 5`: `-2 != 7`, `cur = 1`. Nahi.
- `i = 6`: `-2 == -2`, `cur = 2`. Nahi.
- `i = 7`: `-2 == -2`, `cur = 3`. `3 > 3`? Nahi. Tie `7` ko rakhta hai.
- `i = 8`: `5 != -2`, `cur = 1`. Nahi.

Jawab `3 7` hai, expected output jaisa hi. Kadam `i = 7` dekho: strict `>` hi tie par pehle block ko rakhta hai. Baad wale block ko jagah lene ke liye **strictly** lamba hona padega.

Ab doosra example, `-1000000000 3 3 3 3 3`. `3` ka block `i = 5` par `cur = 5` tak badhta hai, aur niyam 3 wahin, loop ke andar hi, `5 > 1` dekh leta hai. Loop ke baad ke liye kuch nahi bachta.

Aakhri do examples jaldi ki jaanch hain. `8` par loop bilkul nahi chalta, aur shuruaati values pehle se `1 8` kehti hain. `5 5 3 5 5` par: `i = 1` par pehla block `cur = 2` tak pahunchta hai aur best banta hai; `i = 2` par `3` naya block shuru karta hai, `cur = 1`; `i = 3` par `5`, `3` se alag hai, isliye wo **ek aur** naya block shuru karta hai, `cur = 1`, bhale hi `5` pehle dikh chuka ho; `i = 4` par `cur = 2`, aur `2 > 2` galat hai. Jawab `2 5` hai, aur ye pehle block se aata hai. Code kabhi nahi poochhta ki value pehle dikhi thi ya nahi. Wo sirf poochhta hai ki **theek pichhle** box me same value hai ya nahi.

> **Note:** Plan ko har example par chalana, sirf chune hue par nahi, ek minute leta hai aur zyaadatar bugs ko likhne se pehle hi pakad leta hai. Jo log apna plan aise jaanchte hain, unhe samasya baad me bhi behtar yaad rehti hai, kyunki unhone khud ko use do baar samjhaaya hota hai.

#### Compare karne ki do jagah

Ise likhne ka ek aur natural tareeka hai: block ko best se sirf tab compare karo **jab wo khatam ho**, yaani jab alag value aaye.

```text
if a[i] == a[i - 1]: cur += 1
else: (compare cur with the best) ; cur = 1
```

Ye theek plan hai, aur isme comparisons bhi kam hote hain. Par list ka aakhri block loop ke andar kabhi khatam nahi hota: uske baad koi alag value nahi aati. Isliye is style ko **loop ke baad ek aur comparison** chahiye. Wo bhool gaye, to `-1000000000 3 3 3 3 3` par paanch `3` wala block kabhi compare nahi hota. Code `1 -1000000000` print karta hai. Sirf ek reading ho to kuch bhi compare nahi hota.

Har kadam par compare karna, jaise hum karte hain, ye special case hata deta hai: best hamesha taaza rehta hai, aakhri box par bhi.

#### Teen galat raaste

Chalo fisalne ki jagahein ikattha karte hain, kyunki har ek asli aadat hai.

- **Aakhri block bhoolna.** Upar samjhaaya. **Seekh: jab tum "group ke end par" kuch karte ho, to aakhri group ko loop ke baad apna check chahiye. Ya har kadam par karo.**
- **Tie par `>=` lena.** Hamare pehle example me `-2` ka block `i = 7` par `cur = 3` tak pahunchta hai, aur `3 >= 3` use jagah lene deta hai. Code `3 -2` print karta hai. `1 2 3` par ye aur bura hai: har block length 1 ka hai, aur `>=` har box par best badal deta hai, isliye hum `1 1` ki jagah `1 3` print karte hain. **Seekh: strict `>` pehla rakhta hai; `>=` aakhri.**
- **`cur` ko 0 par reset karna.** Counter ko "saaf" karna natural lagta hai. Par jo box block todta hai wo khud naye block ka pehla box hai, isliye naye block ki length pehle se 1 hai. `cur = 0` ke saath pehle ke baad har block ek kam gina jaata hai. Hamare example me `7` aur `-2` ke blocks length 2 ke lagte hain, aur code `2 4` print karta hai. **Seekh: poochho ki counter ka matlab kya hai. Yahan `cur` ka matlab "`i` par khatam hone wale block ki length" hai, aur wo kabhi 0 nahi hoti.**

#### Recap

1. Ek walk; `cur` box `i` par khatam hone wale block ki length hai.
2. Padosi ke barabar: `cur += 1`. Alag: `cur = 1`.
3. Har kadam par strict `>` se compare karo, aur value ke roop me `a[i]` save karo.

Pseudocode ke roop me:

```text
bestLen = 1, bestVal = a[0], cur = 1
for i = 1 .. n-1:
    cur = (a[i] == a[i-1]) ? cur + 1 : 1
    if cur > bestLen: bestLen = cur, bestVal = a[i]
return bestLen, bestVal
```

## Code likho

Agar examples aur pseudocode ho gaye, to ye hissa aasan hai. Likhne se pehle kuch sanity checks:

- Kya teeno variables box 0 se shuru hote hain (`cur = 1`, `bestLen = 1`, `bestVal = a[0]`)? Haan.
- Kya loop `i = 1` se shuru hota hai, taaki `a[i - 1]` hamesha ho? Haan.
- Kya comparison `a[i] == a[i - 1]` hai, padosi se? Haan.
- Kya naya block `1` se shuru hota hai, `0` se nahi? Haan.
- Kya best **har** kadam par jaancha jaata hai, taaki aakhri block kabhi na chhoote? Haan.
- Kya ye strict `>` hai, taaki tie par pehla block jeete? Haan.
- Kya `bestLen` aur `bestVal` saath me badalte hain? Haan, ek hi `if` me.

[[code-tabs]]

Dekho ye hissa kitna chhota hai. Asli kaam sochne me tha.

## Jaancho aur seekho

Chalo pehle sample par code ko kadam-kadam dekhte hain: `cur` kaise badhta aur reset hota hai, aur best kab badalta hai.

[[visual:longest-same-run-dry-run]]

### Time complexity kya hai?

Ek walk jisme `n - 1` kadam hain, aur har kadam do comparisons aur ek assignment karta hai, isliye Time complexity `O(n)` hai. Barabar readings ki list par brute force `O(n^2)` tha.

### Space complexity kya hai?

`O(1)` extra: `cur`, `bestLen` aur `bestVal`. Hum blocks ko khud kabhi store nahi karte.

### Dilchasp observations

- Brute force har block ko uske andar ke har box se naapta tha. Walk har block ko **ek baar** naapta hai, har box se 1 judwa kar. Dohraya hua kaam dhoondhna hi dheeme se tez tak ka aam raasta hai.
- `cur` ka saaf matlab hai, "`i` par khatam hone wale block ki length". Har niyam (1 se shuru, 1 jodo, 1 par reset) usi ek vaakya se nikalta hai.
- Compare kahan karte ho, ye maayne rakhta hai: "group ke end par" ko loop ke baad ek extra check chahiye; "har kadam par" ko nahi.
- Sorting is samasya ko bigaad degi: wo barabar values ko saath le aati hai aur aise blocks bana deti hai jo the hi nahi.

### Aam galtiyan

- Sirf block khatam hone par compare karna aur aakhri block bhoolna.
- `>` ki jagah `>=`, jo tie par aakhri block rakhta hai.
- Naye block par `cur = 0`, jisse baad ka har block ek chhota ho jaata hai.
- `a[i]` ko `a[i - 1]` ki jagah best block ki value se compare karna.

### Hamare tests kaunse edge cases jaanchte hain

Ek reading, do barabar aur do alag readings, har reading barabar, koi do padosi barabar nahi, bilkul aakhir me sabse lamba block, do aur teen blocks ke beech ties, do alag blocks me same value, `-1000000000` aur `1000000000` ki readings, aur `75000` aur `100000` readings ki lambi lists jinme chhote aur lambe dono blocks hain.

### Interview follow-ups

- "Batao sabse lamba block kahan shuru hota hai." Jab `cur > bestLen` ho, to block `i - cur + 1` par shuru hua tha; wo save karo.
- "**Badhti** readings ka sabse lamba block dhoondho." Wahi walk, `==` ki jagah `a[i] > a[i - 1]` ke saath.
- "Block ke andar ek alag reading ki chhoot do." Isme do counters chahiye, aur ye sliding windows ki taraf achha kadam hai.

### Related problems

`max-and-its-count` bhi ek value ke saath ek counter rakhta hai jo dobara shuru hota hai; `biggest-jump` har box ko uske padosi se compare karta hai; `top-two-sum` ek walk me do variables rakhta hai.

**Reflection naye idea ko purane se jodta hai: sabse lamba block ek counter par max pattern hai, aur counter bas reset ke saath counting hai.**
