## Samasya

**Patthar 1 se `n` tak numbered hain. Patthar `i` se Ravi aage `i + 1` se `i + a[i]` tak kisi bhi patthar par kood sakta hai. Wo patthar 1 par shuru karta hai. Agar wo patthar `n` tak pahunch sakta hai to `YES` print karo; warna us sabse door ke patthar ka number print karo jis par wo khada ho sakta hai.**

```
Input:
7
2 3 1 0 2 0 1

Output:
YES
```

Ravi 1 → 2 koodta hai (patthar 1 se 1 ya 2 patthar aage ja sakte hain), phir 2 → 5 (patthar 2 se 3 tak), phir 5 → 7 (patthar 5 se 2 tak). Patthar 7 aakhri patthar hai, to hum `YES` print karte hain.

## Samasya samjho

Code se pehle thoda dheere chalte hain. "`a[i]` pattharon tak koodo" ke shabdon me do details chhupi hain jo sab kuch tay karti hain.

Pehli, **"tak" ka matlab 1 se `a[i]` tak koi bhi length hai**, theek `a[i]` nahi. Dhakka 2 wale patthar 1 se Ravi patthar 2 ya patthar 3 par utar sakta hai. Wo khud chunta hai. Yahi chunaav problem ko bahut saare raaston ki search jaisa dikhata hai.

Doosri, **0 patthar sirf tab jaal hai jab tum us par utro.** Dhakka 0 ke saath Ravi patthar chhod nahi sakta. Par use uske upar se koodne se koi nahi rokta. Example me patthar 4 aur patthar 6 0 patthar hain, aur raasta 1 → 2 → 5 → 7 unhe kabhi chhoota nahi.

Ab output. Jawab 2 tarah ke hain:

- **`YES`** jab patthar `n` tak jumps ke kisi sequence se pahuncha ja sake.
- **Ek patthar number** jab nahi pahuncha ja sake. Wo number sabse bada patthar hai jis par Ravi kisi bhi jumps ke sequence se khada ho sakta hai. Ye 1-based hai, story ke pattharon ki tarah.

Hal ka dhaancha, hal jaanne se pehle:

```
read a -> find which stones can be stood on -> last stone among them? YES : the largest one
```

### Input ke baare me sawaal

- Kitne patthar? **1 se 2 · 10^5 tak.** 1 patthar ke saath Ravi pehle se aakhri patthar par hai.
- Dhakka kitna bada? **0 se 10^9 tak.** Dhakka patthar `n` se bahut aage tak point kar sakta hai. Koi baat nahi: wo `i + a[i]` tak ke kisi bhi maujood patthar par utar sakta hai.
- Kya dhakka negative ho sakta hai? **Nahi.** Wo kabhi peeche nahi koodta.
- Kya aakhri patthar ka dhakka matter karta hai? **Nahi.** Patthar `n` par khade hote hi kaam khatam.

### Output ke baare me sawaal

- Kya hamesha jawab hai? **Haan.** Patthar 1 par hamesha khada hua ja sakta hai, to sabse door ka patthar kam se kam 1 hai.
- Kya kai output sahi ho sakte hain? **Nahi.** Sabse door ka pahunchne layak patthar ek hi number hai.
- Kya number 0-based hai? **Nahi.** Patthar 1 se gine jaate hain, to jab jawab `YES` nahi hai, wo 1 aur `n - 1` ke beech hai.

> **Note:** "`a[i]` tak" aur "theek `a[i]`" alag problems hain. "Theek" ke saath pahunchne layak pattharon me chhed ho sakte hain, aur asli search chahiye. "Tak" ke saath hum dekhenge ki koi chhed nahi hota. Kuch bhi design karne se pehle ye shabd do baar padho.

Ab task pata hai. Chalo hal dhoondhte hain.

## Hal tak pahuncho

Chalo pehle kuch cases haath se nikaalte hain.

**Example 1:** `a = 2 3 1 0 2 0 1` → `YES`.

**Kyun ye example?** Isme 2 zero patthar hain, aur ek lalchaane wali strategy seedhe pehle wale me ghus jaati hai. Ye ye bhi dikhata hai ki best jump ka sabse lamba hona zaroori nahi.

**Example 2:** `a = 3 1 1 0 5 2` → `4`.

**Kyun ye example?** Patthar 1, 2 aur 3 sab patthar 4 par ruk jaate hain, jo 0 patthar hai. Patthar 5 ka dhakka 5 jitna bada hai, par Ravi patthar 5 par kabhi khada nahi ho sakta. Jo hal har patthar ka dhakka use karta hai, pahunchne layak ho ya nahi, wo yahan `YES` print karta hai, jo galat hai.

**Example 3:** `a = 0 5 5 5` → `1`.

**Kyun ye example?** Ravi shuru se hi phansa hai. Jawab sabse chhota possible hai, patthar 1. Ye check karta hai ki hum patthar number print karte hain, 0 ya "NO" nahi.

Chalo Example 1 par patthar 1 se shuru karte hain aur har wo patthar likhte hain jis par Ravi khada ho sakta hai.

- Patthar 1 (dhakka 2) use patthar 2 aur 3 par utaarta hai.
- Patthar 2 (dhakka 3) use patthar 3, 4 aur 5 par utaarta hai.
- Patthar 3 (dhakka 1) use patthar 4 par utaarta hai.
- Patthar 4 (dhakka 0) use kahin nahi utaarta.
- Patthar 5 (dhakka 2) use patthar 6 aur 7 par utaarta hai.

To jin pattharon par wo khada ho sakta hai wo 1, 2, 3, 4, 5, 6 aur 7 hain. Patthar 7 unme hai: `YES`.

Us list ko dekho. Har naya pahunchne layak patthar pichhle walon ke **theek bagal me** tha. Patthar 1 ne 2 aur 3 diye; patthar 2 ne 5 tak diye; patthar 5 ne 7 tak diye. Kabhi "1, 2, 3, phir 6" jaisa gap nahi aaya. Ise yaad rakho; yahi hal ka dil hai.

Observations:

- **Agar Ravi patthar `j` par khada ho sakta hai, to wo `j` se pehle ke har patthar par khada ho sakta hai.** Jis jump ne use `j` par ya uske aage utaara, wo kisi patthar `i < j` se shuru hua jahan `i + a[i] ≥ j`, to wahi dhakka use `i` aur `j` ke beech kisi bhi patthar par utaar sakta tha.
- **To pahunchne layak patthar hamesha ek block `1, 2, ..., r` hain.** Ek number, `r`, poore set ko batata hai.
- **Block ke bahar ka patthar kabhi madad nahi karta.** Uska dhakka bekaar hai, kyunki wo us par kabhi khada nahi hota.

### Lalchaane wala galat greedy

Lesson ne kaha tha: greedy par bharosa karne se pehle use todne ki koshish karo. Yahan sabse natural greedy hai **"jahan khade ho wahan se hamesha sabse lamba jump lo"**. Ye sahi lagta hai: door jaana accha hai, to jitna ho sake utna door jao.

Ise Example 1 par chalao. Patthar 1 se sabse lamba jump 2 patthar ka hai, patthar 3 tak. Patthar 3 se sabse lamba jump 1 ka hai, patthar 4 tak. Patthar 4 ka dhakka 0 hai. Ravi phans gaya, aur ye greedy `4` print karta hai.

**Par sahi jawab `YES` hai!** Chhota jump 1 → 2 patthar 2 par utaarta hai, jiska dhakka 3 use patthar 5 tak le jaata hai. Patthar 1 se sabse lamba jump galat chunaav tha kyunki wo galat cheez naap raha tha. Wo dekh raha tha **kahan utroge**, ye nahi ki **utarne wala patthar aage kitna door le ja sakta hai**.

Yahi hamara counter-example hai: `2 3 1 0 2 0 1`. Isse bhi chhota hai `2 4 1 0 0 0`: patthar 1 se sabse lamba jump patthar 3 par utaarta hai aur patthar 4 par khatam hota hai, jabki patthar 2 par chhota jump seedhe patthar 6 tak pahunchta hai. Seekh: greedy sahi cheez ke baare me greedy hona chahiye. Yahan wo "sabse door utarna" nahi, "sabse door reach" hai.

Doosra galat idea hai **"0 patthar raasta rok deta hai"**. `2 0 1` par 0 patthar patthar 2 hai, aur Ravi patthar 1 se uske upar se patthar 3 par koodta hai. Pehle 0 par rukna `YES` ki jagah `2` print karta hai.

### Brute force

Seedha tareeka wahi list follow karta hai jo humne haath se banayi. Patthar 1 mark karo. Pattharon par kram se chalo; har marked patthar `i` se `i + 1` se `i + a[i]` tak har patthar mark karo (par `n` ke aage nahi).

```
can[1] = true
for i = 1 to n:
    if can[i]:
        for j = i + 1 to min(n, i + a[i]):
            can[j] = true
if can[n]: print YES
else: print the largest j with can[j]
```

Kram se chalna safe hai, kyunki jumps sirf aage jaate hain: jab tak hum patthar `i` par pahunchte hain, `i` par utarne wala har jump kisi pehle ke patthar se shuru hua, to `can[i]` pehle se final hai.

Ye saaf sahi hai; yahi hamara `brute.py` hai. Ye kitna dheema hai? Har marked patthar `min(a[i], n - i)` tak patthar mark karta hai. Agar har dhakka bada ho, to patthar 1 lagbhag `n` patthar mark karta hai, patthar 2 lagbhag `n - 1`, aur aise hi: lagbhag `n^2 / 2` marks. `n = 2 · 10^5` par ye **2 · 10^10 marks** hain, 1 second se bahut zyada. Chhote dhakkon ke saath bhi ye bekaar mehnat karta hai: pehle se marked pattharon ko baar baar mark karta hai.

> **Note:** Har pahunchne layak cell ko mark karne wala brute force accha checker hai, aur "kya main pahunch sakta hoon?" ke baare me shuru me aise hi sochna chahiye. Speed-up tab aata hai jab tum dekhte ho ki marked set ka shape simple hai, yahan ek bina toota block, aur sirf wahi shape store karte ho.

### Optimal

Kyunki pahunchne layak patthar hamesha block `1..reach` hain, hum sirf `reach` rakhte hain, ab tak ka sabse door ka pahunchne layak patthar.

- `reach = 1` se shuru karo.
- `i = 1, 2, 3, ...` chalo **jab tak `i ≤ reach`**. Patthar `i` block ke andar hai, to Ravi us par khada ho sakta hai, aur us se `i + a[i]` tak kahin bhi utar sakta hai. To `reach = max(reach, i + a[i])` karo.
- Ruko jab `i` `reach` ke aage nikal jaaye (phans gaye) ya jab `reach ≥ n` (aakhri patthar andar hai).

Aakhir me `reach ≥ n` matlab `YES`. Warna `reach` theek wahi sabse door ka patthar hai jis par wo khada ho sakta hai.

Chalo Example 1, `2 3 1 0 2 0 1`, chalate hain:

- Shuru: `reach = 1`.
- `i = 1`: `1 + 2 = 3 > 1`, to `reach = 3`.
- `i = 2`: `2 + 3 = 5 > 3`, to `reach = 5`.
- `i = 3`: `3 + 1 = 4`, 5 se zyada nahi.
- `i = 4`: `4 + 0 = 4`, 5 se zyada nahi.
- `i = 5`: `5 + 2 = 7 > 5`, to `reach = 7`. Ab `reach ≥ 7 = n`, to hum rukte hain aur `YES` print karte hain.

Aur Example 2, `3 1 1 0 5 2`:

- Shuru: `reach = 1`.
- `i = 1`: `1 + 3 = 4`, to `reach = 4`.
- `i = 2`: `3`, koi badlaav nahi. `i = 3`: `4`, koi badlaav nahi. `i = 4`: `4`, koi badlaav nahi.
- `i = 5`: par `5 > reach = 4`, to walk ruk jaata hai. Patthar 5 kabhi use nahi hota.

`reach = 4 < 6`, to hum `4` print karte hain. Condition `i ≤ reach` hi patthar 5 ke dhakke ko bahar rakhti hai.

**Ye sahi kyun hai? Ek "stays ahead" argument.** Hamare `reach` ko Ravi ke kisi bhi asli jumps ke sequence se compare karo. Daava: jab walk patthar `1..i` dekh chuka hai, to `reach` kam se kam utna door hai jitna koi bhi patthar jahan Ravi sirf patthar `1..i` ke dhakkon se pahunch sake. Shuru me ye sach hai, kisi dhakke se pehle, jab dono patthar 1 hain. Ab maan lo ye `i - 1` ke liye sach hai, aur koi raasta patthar `i` ka dhakka use karta hai. Patthar `i` par khade hone ke liye us raaste ko `i` se pehle ke pattharon ke dhakkon se wahan pahunchna pada, to `i ≤ reach`, aur hamara walk patthar `i` ko dekhta hai. Raasta phir zyada se zyada `i + a[i]` par utarta hai, aur hamara `reach` kam se kam `i + a[i]` ban jaata hai. To hamara `reach` har kadam par har raaste se **aage rehta hai**. Ye kabhi zyada daava bhi nahi karta: `reach` ki har value kisi sach me pahunchne layak patthar `i` ka `i + a[i]` hai, aur wahan se uske tak ka har patthar pahunchne layak hai. To `reach` theek sabse door ka pahunchne layak patthar hai.

Dekho ye lesson ke sochne ke tareeke se kaise milta hai. Greedy chunaav hai "sirf sabse door ki reach yaad rakho aur use kabhi wapas mat lo". Hume kabhi tay nahi karna padta ki Ravi kaunsa jump leta hai; hum sirf best frontier rakhte hain, aur proof dikhata hai ki koi raasta uske aage nahi ja sakta.

Numbers ke baare me: `i + a[i]` zyada se zyada `2 · 10^5 + 10^9` hai, lagbhag `1.0002 · 10^9`. Ye ab bhi 32-bit `int` me fit hota hai (lagbhag `2.1 · 10^9` tak). Phir bhi hum `long long` aur `long` use karte hain; isme kuch kharch nahi aur limits kabhi badhein to bhi safe hai.

**C++: `i ≤ reach` guard ke saath walk.**

```cpp
long long reach = 1;
for (int i = 1; i <= reach && reach < n; i++) {
    long long far = i + a[i];
    if (far > reach) reach = far;
}
if (reach >= n) cout << "YES\n";
else cout << reach << "\n";
```

Loop condition ke 2 hisse hain. `i <= reach` matlab "Ravi patthar `i` par khada ho sakta hai". `reach < n` matlab "abhi kaam khatam nahi hua". Kyunki loop chalte waqt `reach < n` hai, `i` kabhi `n` ke aage nahi jaata, to `a[i]` hamesha ek asli patthar hai.

**Java: wahi `long` ke saath.**

```java
long reach = 1;
for (int i = 1; i <= reach && reach < n; i++) {
    long far = i + a[i];
    if (far > reach) reach = far;
}
System.out.println(reach >= n ? "YES" : String.valueOf(reach));
```

Yahan `a` size `n + 1` ka `long[]` hai, index 1 se bhara, to patthar `i` `a[i]` hai.

## Code likho

Agar block wala idea saaf hai, to code kuch hi lines ka hai. Pehle sanity checks:

- Kya `reach` 1 se shuru hota hai, wo patthar jis par Ravi khada hai?
- Kya loop patthar ko sirf tab use karta hai jab `i ≤ reach`?
- Kya wo `reach ≥ n` hote hi ruk jaata hai?
- Kya 0 patthar ko "kuch nahi jodta" maana gaya hai, "sab kuch roko" nahi?
- Kya print hua patthar 1-based hai?
- `n = 1` par kya wo array ke aage padhe bina `YES` print karta hai?

[[code-tabs]]

Saare 5 programs ek number, `reach`, rakhte hain aur pattharon par tab tak chalte hain jab tak wo uske andar hain. C, C++ aur Java dhakkon ko 64-bit values me rakhte hain; JavaScript numbers `10^9 + 2 · 10^5` se bahut aage tak exact hain. Java `In` reader se padhta hai, kyunki `Scanner` se 2 · 10^5 numbers dheeme honge.

## Jaancho aur seekho

Chalo code ko Example 1 par chalaate hain aur `reach` ko badhte dekhte hain.

[[visual:stones-dry-run]]

`reach` 1, 3, 5 hota hai, phir patthar 3 aur 4 ke liye 5 par rehta hai, phir patthar 5 par 7 tak koodta hai. 0 patthar use kabhi peeche nahi kheenchte; wo bas kuch nahi jodte.

**Time complexity:** O(n). Har patthar zyada se zyada ek baar dekha jaata hai, 1 jod aur 1 comparison ke saath. `n = 2 · 10^5` par ye lagbhag 2 · 10^5 kadam hain, jabki brute force me 2 · 10^10 marks tak.

**Space complexity:** dhakke store karne ke liye O(n). Walk ko khud sirf `i` aur `reach` chahiye; tum har dhakka padhte hi process bhi kar sakte ho, par sirf jab tak `i ≤ reach`, to store karna aasaan hai.

Dilchasp observations:

- **Pahunchne layak pattharon ka set ek block hai.** Ye ek baat raaston ki search ko ek number me badal deti hai.
- **Sahi cheez ke baare me greedy bano.** "Yahan se sabse lamba jump" fail hota hai; "ab tak ki sabse door reach" kaam karti hai.
- **Jis patthar par khade nahi ho sakte uska koi dhakka nahi.** Guard `i ≤ reach` hi Example 2 par sahi aur galat ka poora fark hai.
- **Upar se koode gaye 0 patthar nuksaan nahi karte.** Wo tumhe tabhi rokte hain jab har raasta un par utare.

Humne kaise test kiya:

- Brute force, jo har pahunchne layak patthar mark karta hai, ne saare chhote tests check kiye.
- `2 3 1 0` repeat karke bane tests me sabse lamba jump 0 patthar par utarta hai, jo us greedy ko pakadta hai.
- "Wall" tests har pahunchne layak dhakke ko theek ek 0 patthar tak bhejte hain aur uske baad bade dhakke rakhte hain, jo har patthar ka dhakka use karne ko pakadta hai.
- Jin tests me 0 patthar hamesha upar se koode jaate hain, wo "pehle 0 par ruko" ko pakadte hain.
- Jin tests ka jawab patthar 1 ya patthar `n - 1` hai, wo 0-based jawab aur off-by-one seemaayein pakadte hain.
- `n = 2 · 10^5`, 10^9 ke paas kuch dhakke aur dhakka 1 ki lambi chains wale tests speed aur badi values check karte hain.

Aam galtiyan:

- Current patthar se sabse lamba jump lena.
- `reach` ke aage ke pattharon se `reach` update karna.
- Har 0 patthar ko dead end maanna.
- 0-based index print karna, ya patthar number ki jagah `NO` print karna.
- Bhool jaana ki `n = 1` pehle se `YES` hai.

Is chapter ke related problems: `fewest-hops-to-shore` (wahi patthar, par ab sabse kam jumps; frontier wala idea layers me badhta hai), `most-shows-one-hall` (lesson ka classic greedy exchange argument ke saath), aur `fuel-pump-round-trip` (ek aur walk jo ek running number rakhta hai aur jaanta hai kab ek start chhodna hai).

Interview follow-ups:

- **Aakhir tak pahunchne ke liye sabse kam jumps kitne?** Current jumps ki ginti ki sabse door reach ko ek layer ki tarah rakho; jab `i` layer ke ant ke aage jaaye, ek jump aur gino. Yahi `fewest-hops-to-shore` hai.
- **Agar Ravi peeche bhi kood sake to?** Tab pahunchne layak patthar block nahi bhi ho sakte, aur pattharon par breadth-first search chahiye.
- **Agar dhakka exact ho, "tak" nahi?** Wahi baat: block wali property toot jaati hai, aur tum brute force ki tarah patthar mark karte ho (ya graph search use karte ho).
- **Agar ek asli raasta batana pade to?** `reach` ki har nayi value ke liye yaad rakho kaunse patthar `i` ne use banaya; phir ant se peeche chalo.
- **Agar sawaalon ke beech dhakke badlein to?** Tab `i + a[i]` ke range maximums ke liye data structure chahiye, jo course me aage aata hai.

**Revision card:** `reach = 1`; `i = 1, 2, ...` ke liye jab tak `i ≤ reach` aur `reach < n`: `reach = max(reach, i + a[i])`; `reach ≥ n` → `YES`, warna `reach` print karo. O(n). Proof: pahunchne layak patthar block `1..reach` hain, aur `reach` har raaste se aage rehta hai.

**Jab pahunchne layak set me koi chhed nahi ho, to raaste dhoondhna band karo: sirf uska frontier rakho, use utna door dhakelo jitna koi pahunchne layak patthar allow kare, aur har lalchaane wale greedy ko pehle ek chhote counter-example par test karo.**
