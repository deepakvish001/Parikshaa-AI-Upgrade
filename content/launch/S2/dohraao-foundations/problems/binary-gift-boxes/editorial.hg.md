## Samasya

**`n` mithaiyon ka box `n / 2` neeche round aur `n / 2` upar round wale boxes me bant-ta hai, aur ek se zyada mithai wala har box phir bant-ta hai, jab tak saare boxes me 1 na ho. `10^18` tak ke har `n` ke liye print karo ki kitne alag box sizes kabhi aate hain.**

```text
Input          Output
3              4
5              1
1              5
10
```

`n = 5` ke liye sizes hain 5, phir 2 aur 3, phir 1, 1, 1 aur 2, phir 1: chaar alag sizes, 5, 3, 2 aur 1. `n = 1` ke liye kuch nahi bant-ta. `n = 10` ke liye sizes 10, 5, 3, 2 aur 1 hain.

## Samasya samjho

Turant code par mat koodo. Agar pehle ek system se samasya samjhoge, to baad me galti kam hogi. Ye chapter har problem par Polya ke chaar kadam maangta hai: samjho, plan, code, jaancho. Hum pehle kadam se shuru karte hain.

> **Note:** Ye revision ka problem hai, isliye statement auzaar ka naam nahi batata. "Har naya box isi tarah phir baanta jaata hai" ek aisi samasya batata hai jisme uski chhoti copies hain, jo recursion chapter ka ishaara hai. Par `10^18` ishaare ka doosra hissa hai: hum kuch bhi karein, har box par nahi ja sakte.

Chalo statement ko uske **key hisson** me todte hain:

- Size `n > 1` ka box **do** boxes banta hai: `n / 2` neeche round aur `n / 2` upar round. Even `n` ke liye dono same hain.
- Ek se zyada mithai wala **har** naya box phir baanta jaata hai. 1 ka box kabhi nahi bant-ta.
- Hum **alag sizes** ginte hain, boxes nahi. Size 3 ke do boxes ek hi design hain.
- `n` ka pehla box ginta hai, aur size 1 bhi.
- Hume `n` ki `t` alag values milti hain, har ek ka ek jawab.

Poora program hum khud likhte hain, isliye pehle uska dhaancha likh lete hain:

```cpp
int main() {
    // read t
    // for each test: read n (it can be 10^18, so 64-bit)
    //     count the different box sizes while splitting n down to 1s
    //     print the count
    return 0;
}
```

Abhi hume nahi pata ki har box banaaye bina kaise ginein. Chalo pehle sawaal poochhte hain.

### Input ke baare me sawaal

- Kitne tests? **`10^4` tak.**
- `n` kitna bada? **1 se `10^18` tak.** Ye `int` (lagbhag `2.1·10^9`) se kahin upar hai, isliye `n` aur har size jo hum nikaalte hain `long long` (Java `long`) hona chahiye.
- Kya `n` 1 ho sakta hai? **Haan**, aur tab sirf size 1 hai, isliye jawab 1 hai.

### Baantne ke baare me sawaal

- Kul kitne boxes bante hain? Har baantna ek box ko do banata hai, aur hum 1 ke `n` boxes par rukte hain. To lagbhag `2n` boxes. `n = 10^18` ke liye ye ek-ek karke banaane ke liye bahut zyada hain.
- Kitne **levels** hain? Har level sizes ko aadha karta hai, isliye lagbhag `log2(n)` levels: `10^18` ke liye lagbhag 60.

### Output ke baare me sawaal

- Har test ka ek number. Ye kam se kam 1 hai, aur jaisa hum dekhenge, chhota hai: zyada se zyada lagbhag 120.

> **Note:** "Seedha plan kitni cheezon ko chhoota hai?" speed ka pehla sawaal hai. Yahan seedha plan `2·10^18` boxes chhoota hai, isliye koi code likhne se pehle hi hume pata hai ki alag idea chahiye.

Ab input aur output samajh aa gaye. Chalo hal dhoondhte hain.

## Hal tak pahuncho

Ye Polya ka doosra kadam hai: plan. Pehle kuch examples dekhte hain.

```text
n = 7  ->  7 | 3 4 | 1 2 2 2 | 1 1 1 1 1 1   ->  sizes 7, 4, 3, 2, 1  ->  5
```

**Kyun ye example?** Ye statement ka example hai. Level 3 me sizes 1 aur 2 mile hue hain, aur level 2 me 3 aur 4: ek level par do sizes.

```text
n = 1  ->  1   ->  1
```

**Kyun ye example?** Sabse chhota case. Kuch nahi bant-ta, aur jawab 0 nahi hai.

```text
n = 3  ->  3 | 1 2 | 1 1   ->  sizes 3, 2, 1  ->  3
```

**Kyun ye example?** Size 1 **do** levels par aata hai: ek baar 3 ke aadhe ki tarah, aur phir 2 ke aadhe ki tarah. Jo plan har level ke sizes gin kar jodta hai wo yahan 4 paata hai.

Haath se chalane ke liye hum pehle sample ka `n = 10` lenge. Isme paanch levels hain, pattern dekhne ke liye kaafi, aur phir bhi chhota.

Chalo ek bade number, `n = 13`, ke levels banaate hain:

```text
level 1:  13
level 2:  6 7
level 3:  3 3 3 4
level 4:  1 2 1 2 1 2 2 2
level 5:  1 1 1 1 1 1 1 1 1 1
```

Kuch observations:

- **Har level par sizes me zyada se zyada 1 ka fark** hai. Level 2 hai `6, 7`; level 3 hai `3, 4`; level 4 hai `1, 2`.
- Kyun? Agar ek level me sirf sizes `a` aur `a + 1` hain, to `a` ke aadhe aur `a + 1` ke aadhe sab `a / 2` neeche round aur `(a + 1) / 2` upar round ke beech hain, aur in dono me zyada se zyada 1 ka fark hai.
- To har level par **zyada se zyada do alag sizes** hain, jabki boxes ki ginti har baar dugni hoti hai.
- Sizes **kabhi badhte nahi**: ek level ka sabse bada size upar wale level ke sabse chhote size se kabhi zyada nahi. To ek size sirf agle level par dobara aa sakta hai, jaise `n = 3` me size 1, ya `n = 5` me size 2.

### Brute force

Recursion chapter ek swabhaavik pehla plan deta hai: ek function jo ek box sambhale, naya ho to uska size likhe, aur dono aadhon par khud ko bulaaye.

```python
def split(s, seen):
    if s not in seen:
        seen.append(s)
    if s == 1:
        return
    split(s // 2, seen)
    split((s + 1) // 2, seen)
```

Ye sahi hai, aur chhote `n` ke liye achha checker hai. Par ye har box ki ek call karta hai: lagbhag `2n` calls. `n = 10^6` ke liye ye pehle se `2·10^6` calls hain, aur `10^18` ke liye hazaaron saal chalega.

Ye wahi samasya hai jo recursion chapter ke seedhe recursive Fibonacci ki thi: **ek hi call baar-baar hoti hai**. `n = 13` ke liye size 3 ki call teen baar hoti hai, aur har ek apne boxes neeche tak baant-ti hai.

Pehla sudhaar hai **level-dar-level** kaam karna aur har level ke sirf alag sizes rakhna: ek level me zyada se zyada do hain, isliye list chhoti rehti hai. Hum ek aur list rakhte hain abhi tak dekhe har size ki, aur har naye size ko usse jaanchte hain. Ye tez hai, lagbhag 60 levels, har ek me do sizes. Hamara brute-force checker theek yahi karta hai.

### Optimal

Observations se hum is idea ko aur aasaan bana sakte hain. Ek level ko poori tarah **do numbers** batate hain, uska sabse chhota size `lo` aur sabse bada size `hi`, jahan `hi` ya to `lo` hai ya `lo + 1`. Aur kyunki sizes kabhi nahi badhte, ek size **naya** tabhi hai jab wo humare gine hue **aakhri** size se chhota ho. To hume dekhe gaye sizes ki list bilkul nahi chahiye: ek number, `last`, kaafi hai.

Agla level un boxes se banta hai jo abhi bhi bant-te hain, yaani 1 se bade size ke saare boxes:

- agar `lo > 1`, to `lo` aur `hi` dono bant-te hain, aur agla level `lo / 2` (neeche) se `(hi + 1) / 2` (upar) tak hai;
- agar `lo = 1` aur `hi = 2`, to sirf 2 bant-te hain, aur agla level bas 1 hai;
- agar `hi = 1`, to kuch nahi bant-ta. Ye **base case** hai.

```python
def count_sizes(lo, hi, last):
    new = 0
    if hi < last:
        new += 1
        last = hi
    if lo < last:
        new += 1
        last = lo
    if hi == 1:
        return new
    small = lo if lo > 1 else hi
    return new + count_sizes(small // 2, (hi + 1) // 2, last)
```

Hum `count_sizes(n, n, n + 1)` se shuru karte hain: pehle level me sirf `n` hai, aur `last = n + 1` ka matlab hai "abhi kuch nahi gina", isliye `n` khud gina jaata hai. Dono checks ka kram dekho: pehle `hi`, phir `lo`. Isse sizes ghatte kram me rehte hain, to `last` wala niyam level ke andar bhi kaam karta hai, aur jab `lo = hi` ho to doosra check `lo < last` ko false paata hai aur same size do baar nahi ginta.

Ye abhi bhi recursion hai, jaisa statement ki shakal kehti hai, par ab har box ki ek call ki jagah **har level ki ek call**: zyada se zyada lagbhag 60 calls gehra, jo bahut surakshit hai.

Chalo `n = 10` ke liye ise haath se chalate hain, pehli call se shuru karke:

- `count_sizes(10, 10, 11)`: 10 naya hai (`10 < 11`), `last = 10`; doosra check `10 < 10` false hai. `lo = 10 > 1`, to `small = 10`, aur agla level `10 / 2 = 5` se `11 / 2 = 5` tak.
- `count_sizes(5, 5, 10)`: 5 naya hai, `last = 5`. Agla level `5 / 2 = 2` se `6 / 2 = 3` tak.
- `count_sizes(2, 3, 5)`: 3 naya hai (`3 < 5`), phir 2 naya hai (`2 < 3`), `last = 2`. Ye 2 naye sizes hain. `lo = 2 > 1`, to `small = 2`, agla level `2 / 2 = 1` se `4 / 2 = 2` tak.
- `count_sizes(1, 2, 2)`: `hi = 2` naya **nahi** hai (`2 < 2` false hai): wo ek level upar gina ja chuka. 1 naya hai. `lo = 1`, to `small = hi = 2`, agla level `1` se `3 / 2 = 1` tak.
- `count_sizes(1, 1, 1)`: kuch naya nahi. `hi = 1`: base case, 0 return.

Wapas aate hue jodo: `1 + 1 + 2 + 1 + 0 = 5`, expected jawab. Chauthi call dilchasp hai: level 4 ka 2 wahi size hai jo level 3 ka 2, aur `last` wala niyam use chhod deta hai.

> **Note:** Jab recursion bahut dheemi ho, to kuch bhi karne se pehle poochho "kaunsi calls same hain?". Yahan ek level ke bahut saare boxes do sizes me simat jaate hain, aur `2^60` calls 60 me.

Chalo jo mila uska recap karte hain:

1. Har level par zyada se zyada do sizes hain, `lo` aur `hi = lo` ya `lo + 1`.
2. Sizes ek level se agle tak kabhi nahi badhte, isliye size naya tabhi hai jab wo aakhri gine size se neeche ho.
3. Har level ki ek recursive call, jo `lo`, `hi` aur `last` le jaati hai.
4. `n = 10^18` ke liye lagbhag 60 calls, sab 64-bit numbers me.

Ab galat raaste, kyunki har ek asli galti hai.

**Galat raasta 1: har box par recursion.** Seedhi recursion sahi hai, isliye use submit karna lalchata hai. Wo har chhota test paas karti hai aur phir `10^18` par kabhi khatam nahi hoti. **Seekh: recursion likhne se pehle uski calls gino. 60 kadmon tak har kadam par do calls matlab `2^60`.**

**Galat raasta 2: har level ke sizes jod dena.** Agar har level apne sizes (1 ya 2) gine aur hum unhe jod dein, to `n = 3` par `1 + 2 + 1 = 4` milta hai, kyunki size 1 level 2 par gina jaata hai aur phir level 3 par. `n = 5` ke liye size 2 do baar ginta hai. **Seekh: "alag" ka matlab poori process me alag hai, sirf ek level ke andar nahi. Poochho ki koi value dobara kahan aa sakti hai.**

**Galat raasta 3: `int` sizes.** Java me `n = 10^18` ke liye `(int) n` sirf neeche ke 32 bits rakhta hai, jisse `-1486618624` milta hai, aur program aaraam se us number ka jawab de deta hai. C++ me `10^18` ko `int` me padhna seedhe fail ho jaata hai. **Seekh: har variable ka type sabse bade input ke hisaab se hai, yahan `10^18`, isliye har jagah `long long`: `lo`, `hi`, `last` aur `small`.**

**Galat raasta 4: base case `hi == 1` bhool jaana.** Iske bina level `1..1` agla level `0..1` banata, aur phir wahi level `0..1` baar-baar. Recursion kabhi nahi rukti, aur 0 mithai wala box to hota hi nahi.

## Code likho

Ye teesra kadam hai: code. Agar examples aur plan ho gaye, to ye hissa aasan hai. Likhne se pehle kuch sanity checks:

- Kya `n`, `lo`, `hi`, `last` aur `small` sab 64-bit hain? Haan: C++ me `long long`, Java me `long`. Python integers ki koi limit nahi. JavaScript me number sirf lagbhag `9·10^15` tak theek hai, isliye JavaScript reference `BigInt` use karta hai.
- Kya pehli call `last = n + 1` use karti hai, taaki `n` gina jaaye? Haan. `n + 1` zyada se zyada `10^18 + 1` hai, jo phir bhi 64 bits me aata hai.
- Kya `hi` ko `lo` se pehle jaancha jaata hai? Haan, taaki `lo = hi` wala level apna size ek baar gine.
- Kya base case `hi == 1` hai, agla level banne se pehle? Haan.
- Kya agla level `small / 2` se `(hi + 1) / 2` tak hai, jahan `lo` 1 ho to `small = hi`? Haan.
- C++ me count ka naam `new` ki jagah `fresh` hai, kyunki wahan `new` ek keyword hai.

[[code-tabs]]

Dekho ye hissa kitna chhota hai. Asli kaam sochne me tha.

## Jaancho aur seekho

Ye chautha kadam hai: jaancho. Chalo pehle sample par code ko dekhte hain, har level ki ek call.

[[visual:binary-gift-boxes-dry-run]]

### Time complexity kya hai?

Har level ki ek call, aur har level par sizes aadhe hote hain, isliye ek test `O(log n)` leta hai: `10^18` ke liye lagbhag 60 calls. Time complexity `O(t · log n)` hai, `10^4` tests ke liye lagbhag `6·10^5` calls.

### Space complexity kya hai?

Call stack ke liye `O(log n)`, lagbhag 60 frames. Hum sizes ki koi list nahi rakhte.

### Dilchasp observations

- **Boxes ki ginti** `2n - 1` tak badhti hai, par **alag sizes ki ginti** lagbhag `2 · log2(n)` rehti hai. Ek bahut badi structure ka saar chhota ho sakta hai, aur saar dhoondhna hi poori samasya hai.
- Dheemi recursion ka ilaaj tha **barabar calls ko milaana**: size 3 ke saare boxes ek jaise behave karte hain, isliye size 3 ko ek baar sambhalte hain. Yahi idea Fibonacci ko tez banata hai, aur aage chal kar dohraayi calls ke jawab yaad rakhne ki ek poori technique banta hai.
- Power of two, `n = 2^k`, ke liye har level par ek size hai, isliye jawab `k + 1` hai. `n = 2^k + 1` ya `2^k - 1` ke liye zyaadatar levels par do sizes hain, aur jawab `2k` ke kareeb hai.
- `10^18` ka jawab 101 hai, isliye input bahut bada hone par bhi output chhota hai.

> **Note:** Kisi idea ko ek vaakya me samjhaana samajh ka achha test hai. Aage badhne se pehle yahan aazmao: "har level par zyada se zyada do sizes hain, aur sizes kabhi nahi badhte, isliye 'aakhri gina' number ke saath har level ki ek call kaafi hai."

### Aam galtiyan

- Har box ke dono aadhon par recursion.
- Upar wala level jaanche bina har level ke sizes jodna.
- `n` ya sizes ke liye `int`.
- `hi` se pehle `lo` jaanchna, jo `last` niyam ka ghatta kram tod deta hai.
- `lo = 1` hone par agla level `lo / 2` se banana, jo 0 deta hai, ek size jo kabhi hota hi nahi.
- JavaScript me `10^18` ke liye `Number` use karna, jo theek nahi hai.

### Hum khud kaise test karein?

Har box par seedhi recursion dheemi par sahi hai, isliye chhote `n` ke liye perfect checker hai: 1 se 2000 tak har `n` ke liye dono ko milao. Phir level-dar-level brute force ko tez version se random bahut badi values par aur powers of two aur unke padosiyon par milao, `2^k - 1`, `2^k` aur `2^k + 1`, jahan levels ki shakal badalti hai.

### Hamare tests kin edge cases ko jaanchte hain

`n = 1`, `n = 2`, `n = 3`, chhote `n` jahan sizes levels ke paar dohraate hain, `2^59` tak powers of two aur unke padosi, `2^31` aur `2^32` ke aas-paas ki values (jahan `int` toot-ta hai), khud `n = 10^18`, aur ek input me `10^4` tests.

### Interview follow-ups

- "Kul kitne boxes bante hain?" Har baantna ek box jodta hai, aur `n - 1` baar baanta jaata hai, isliye `2n - 1` boxes.
- "Kitne levels hain?" Hamari recursion ki calls ki ginti: `1 +` aadha karne ki ginti jab tak `hi` 1 tak na pahunche.
- "Har size ke kitne boxes hain?" Har level par do counts le chalo, ek `lo` ka aur ek `hi` ka, aur nikaalo ki agle level ko har ek ke kitne milte hain.
- "Sirf `k` se zyada mithai wale boxes baante jaate hain." Levels waise hi dikhte hain, sirf base case badalta hai: `hi ≤ k` par ruko, aur `small` ko `k` se upar ka sabse chhota size banao.

**Reflection naye idea ko purane se jodta hai: recursion chapter ne dikhaaya ki seedha Fibonacci isliye dheema hai kyunki wo barabar calls dohraata hai; yahan hum har level ke barabar boxes ko zyada se zyada do sizes me mila dete hain, aur `2^60` calls 60 ban jaati hain.**
