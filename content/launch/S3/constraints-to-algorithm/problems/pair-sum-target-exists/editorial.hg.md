## Samasya

**Tumhe `n` poore numbers diye gaye hain, har ek 0 se 10^6 ke beech, aur ek target `T`. YES print karo agar do alag positions i < j par a_i + a_j = T hai, warna NO print karo.**

```
Input:
5 10
3 8 5 2 7

Output:
YES
```

8 + 2 = 10, aur 8 aur 2 alag positions par hain, isliye jawab YES. 3 + 7 = 10 bhi chalta hai. Ek pair kaafi hai.

## Samasya samjho

Turant hal par mat koodo. Pehle statement dheere padho aur sawaal poochho; isse chhoti galti ka mauka kam hota hai.

> **Note:** Interview me yahan pehla sawaal hai "n kitna bada hai?" Doosra hai "values kitni badi hain?" Pehla kuch ideas ko rok deta hai. Doosra, jaisa hum dekhenge, ek naya idea khol deta hai.

Statement ko tod kar dekho:

- **Do alag positions.** i < j. Ek voucher do baar use nahi ho sakta. Agar T = 10 hai aur 5 sirf ek baar aata hai, to 5 + 5 nahi ginta.
- **Values 0 se 10^6 ke beech.** Chhoti, kabhi negative nahi, aur poore numbers.
- **Target `T` 0 se 2 · 10^6 ke beech.** Do values ka sabse bada jod 10^6 + 10^6 = 2 · 10^6 hai, isliye range ka har T pahuncha ja sakta hai.
- **Sirf YES ya NO.** Hume pair khud nahi chahiye, na hi pairs ki ginti.

Hal pata nahi, par dhaancha pata hai:

```
has_pair(a, T) -> true if some i < j has a[i] + a[j] == T
```

### Input ke sawaal

- `n` kitna bada hai? **2 · 10^5 tak.**
- Kya value 0 ho sakti hai? **Haan.** Tab T = 0 ke liye do zero chahiye.
- Kya values repeat ho sakti hain? **Haan.** Repeat tab matter karte hain jab T kisi value ka double ho.
- Kya `T` kisi value se chhota ho sakta hai? **Haan.** Tab wo value kabhi pair me nahi aa sakti, kyunki doosra number negative hona padega.

### Output ke sawaal

- Ek shabd: **YES** ya **NO**.
- Kya jod 32-bit `int` me aata hai? **Haan.** Zyada se zyada 2 · 10^6. Is samasya me overflow ki chinta nahi.

Ab constraints ko speed limit me badlo, jaise lesson ne kiya tha.

| Idea | Steps at n = 2 · 10^5 | Time at 10^8 per second |
|---|---|---|
| every pair, O(n²) | about 2 · 10^10 | about 200 seconds |
| sort, O(n log n) | about 3.6 · 10^6 | about 36 ms |
| one pass, O(n) | 2 · 10^5 | about 2 ms |

Lesson ki table saaf kehti hai: n 10^5 se 10^6 tak ho to O(n log n) ya behtar. 2 · 10^5 ki limit setter ka tareeka hai ye kehne ka ki "pair loop nahi chalega".

## Hal tak pahuncho

Chalo kuch examples haath se karte hain.

**Example 1:** `T = 10`, `a = 3 8 5 2 7` → YES (8 + 2, ya 3 + 7).

**Kyun ye example?** Ye sample hai, aur iske do jawab hain. Hum ise baad me kadam-kadam trace karenge, isliye pehle se pata hona achha hai ki kya ummeed karein.

**Example 2:** `T = 10`, `a = 5 1 3 8` → NO.

**Kyun ye example?** 5 theek 10 ka aadha hai. 5 + 5 = 10, par 5 sirf ek hai. Baaki jod 6, 8, 13, 4, 9 aur 11 hain. Jo hal kisi number ko khud se pair karne de, wo yahan YES bolta hai aur galat hai.

**Example 3:** `T = 10`, `a = 5 1 5` → YES.

**Kyun ye example?** Ab 5 do baar hai, position 1 aur 3 par. Do alag positions, isliye 5 + 5 ginta hai. Example 2 aur 3 milkar dikhate hain ki har value ki ginti matter karti hai, sirf uska hona nahi.

**Example 4:** `T = 4`, `a = 9 1 3` → YES (1 + 3).

**Kyun ye example?** 9, T se bada hai. Uska partner 4 − 9 = −5 hona chahiye, jo list me kabhi nahi ho sakta. Jo hal array me position −5 dhoondhta hai wo yahan crash hota hai.

**Example 5:** `T = 2000000`, `a = 1000000 1000000` → YES.

**Kyun ye example?** Ye sabse bada jod hai, aur 10^6 ka partner khud 10^6 hai. Size 10^6 ke array me sirf positions 0 se 999999 hoti hain, to 10^6 dhoondhna end se ek aage hoga. Array me 10^6 + 1 cells chahiye.

Observations:

- Number x ke liye uska partner theek **T − x** hona chahiye. Koi choice nahi: partner fixed hai.
- To har x ke liye sawaal "kaunse pairs?" nahi, balki "**kya maine T − x pehle dekha hai?**" hai.
- T − x negative ho sakta hai (jab x > T) ya 10^6 se bada (jab T bada aur x chhota ho). Aisa partner kabhi exist nahi kar sakta.
- Values chhoti hain: zyada se zyada 10^6 + 1 alag values. Itni kam ki har value ko array me apna cell mil sake.

### Brute force

Har pair try karo:

```
for i from 0 to n - 1:
    for j from i + 1 to n - 1:
        if a[i] + a[j] == T:
            return YES
return NO
```

Ye sahi hai. Har pair ek baar jaanchta hai, aur j > i pakka karta hai ki koi position do baar use na ho.

Ab iske kadam gino. Andar wala loop n − 1 baar chalta hai, phir n − 2 baar, aur aise hi. Kul n(n − 1) / 2 pairs. n = 2 · 10^5 par ye lagbhag 2 · 10^10 hai. Har second 10^8 kadam ke hisaab se ye lagbhag 200 seconds hai. Time limit 1 second hai.

> **Note:** "Pair milte hi ruk jaata hai" ise nahi bachata. Setter ko bas ek test chahiye jahan jawab NO ho, ya jahan akela pair bilkul aakhir me ho. Tab har pair jaancha jaata hai. Hamesha worst case gino.

Brute force phir bhi kaam ka hai. Chhote inputs par ye referee hai: hum tez hal ko isse milate hain taaki galtiyan pakdi jaayein.

### Optimal

Values zyada se zyada 10^6 hain. To hum 10^6 + 1 cells ka ek array `seen` rakh sakte hain, har possible value ka ek cell. `seen[v]` batata hai "value v baayein taraf pehle aa chuki hai".

List par ek baar chalo, baayein se daayein. Har number x ke liye:

1. Uska partner nikalo: need = T − x.
2. Agar need 0 aur 10^6 ke beech hai aur `seen[need]` true hai, to partner kahin baayein hai. Jawab YES.
3. Warna `seen[x]` = true mark karo, aur aage badho.

Agar walk bina YES ke khatam ho, jawab NO.

```
seen = array of 10^6 + 1 false values
for each x in a, from left to right:
    need = T - x
    if 0 <= need <= 10^6 and seen[need]:
        return YES
    seen[x] = true
return NO
```

Chalo Example 1, `T = 10`, `a = 3 8 5 2 7` par chalte hain.

- x = 3: need = 7. Abhi kuch nahi dekha. 3 mark karo.
- x = 8: need = 2. Nahi dekha. 8 mark karo.
- x = 5: need = 5. Abhi nahi dekha: humne 5 khud mark nahi kiya. 5 mark karo.
- x = 2: need = 8. 8 position 2 par mark hua tha. Jawab YES.

Aur Example 2, `T = 10`, `a = 5 1 3 8`:

- x = 5: need = 5. Nahi dekha. 5 mark karo.
- x = 1: need = 9. Nahi dekha. 1 mark karo.
- x = 3: need = 7. Nahi dekha. 3 mark karo.
- x = 8: need = 2. Nahi dekha. 8 mark karo.
- Walk khatam: NO.

x = 5 par humne 5 ko mark karne se **pehle** 5 dhoondha. Yahi order poori chaal hai.

Aur Example 4, `T = 4`, `a = 9 1 3`, jahan range check matter karta hai:

- x = 9: need = 4 − 9 = −5. Ye 0 se neeche hai, to koi value partner nahi ho sakti. Lookup chhodo aur 9 mark karo.
- x = 1: need = 3. Nahi dekha. 1 mark karo.
- x = 3: need = 1. 1 mark hua tha. Jawab YES.

Cell `seen[9]` mark hua par kabhi kaam nahi aaya. Koi baat nahi: mark karna 1 kadam ka hai, aur kisi baad ke number ko iski zaroorat ho sakti thi.

**Ye sahi kyun hai?** Dono taraf jaancho.

- Agar jawab YES hai, to walk use dhoondh leta hai. Koi bhi achha pair i < j lo. Jab walk position j par pahunchta hai, wo need = T − a_j = a_i nikalta hai. Position i, j ke baayein hai, to a_i pehle hi mark ho chuka hai. Check safal hota hai, j par ya usse bhi pehle.
- Agar walk YES bolta hai, to sach me pair hai. Usne kisi position j par YES bola kyunki `seen[need]` true tha. Wo cell kisi pehle ki position i < j par set hua tha jahan a_i = need. To a_i + a_j = need + a_j = T, aur i < j.

Dono taraf sahi, isliye walk tabhi YES print karta hai jab pair exist karta hai.

Ab lalchane wala galat raasta. Ye aasan lagta hai ki pehle saari values mark karo aur phir har x ke liye poochho, "kya T − x list me kahin hai?" **Lekin ye galat jawab deta hai!** Example 2 phir lo. Mark karne ke baad `seen[5]` true hai. x = 5 ke liye hum T − 5 = 5 dhoondhte hain, aur wo mil jaata hai. Par akela 5 khud x hai. Program position 1 ko position 1 se jodta hai aur YES print karta hai. Sahi jawab NO hai.

Tum har value kitni baar aati hai ye gin kar, aur need = x par 2 copies maang kar ise theek kar sakte ho. Wo chalta hai, par baayein se daayein wale walk ko koi special case nahi chahiye: jab hum x dekhte hain, array me sirf x se pehle ke numbers hote hain, to x kabhi khud se nahi milta.

> **Note:** Range check `0 <= need <= 10^6` optional nahi hai. Java me `seen[-5]` `ArrayIndexOutOfBoundsException` phenkta hai aur program crash hota hai. C++ me `seen[-5]` wo memory padhta hai jo array ka hissa nahi. Ho sakta hai galat jawab aaye, ho sakta hai crash ho, ya tumhari machine par chal jaaye aur judge par fail ho.

### Beech ka raasta: pehle sort karo

Ek doosra achha idea bhi hai jise chhoti values nahi chahiye. List sort karo. Ek ungli sabse chhote number par rakho aur ek sabse bade par. Agar unka jod T se kam hai, to bada jod paane ke liye baayi ungli daayein khiskao. Agar T se zyada hai, to daayi ungli baayein khiskao. Agar barabar hai, jawab YES. Jab ungliyan mil jaayein, jawab NO.

Chalo ise Example 1, `T = 10` par try karte hain. Sort karke list 2 3 5 7 8 hai.

- Ungliyan 2 aur 8 par: 2 + 8 = 10. Jawab YES.

Ye jaldi ho gaya, to Example 2, `T = 10` try karo, sorted 1 3 5 8.

- 1 + 8 = 9, 10 se kam. Baayi ungli khiskao: 3.
- 3 + 8 = 11, 10 se zyada. Daayi ungli khiskao: 5.
- 3 + 5 = 8, 10 se kam. Baayi ungli khiskao: wo 5 par pahunchti hai, daayi ungli wali position par. Ruko: NO.

Ungli khiskana safe kyun hai? Jab jod bahut chhota hai, to baayein wala number window me bache numbers ke saath kisi pair me nahi ho sakta: daayi ungli pehle hi unme sabse bade par hai, aur wo jod bhi chhota hai. To baayein wala number hataya ja sakta hai. Yahi tark jod bahut bada hone par daayein wala number hatata hai. Har kadam ek number hatata hai, to zyada se zyada n − 1 kadam. Aur kyunki dono ungliyan kabhi ek position par nahi hoti, koi number khud se pair nahi hota.

Ye sort ke liye O(n log n) aur ungliyon ke liye O(n) hai. n = 2 · 10^5 par ye kuch million kadam hain, limit ke kaafi andar. Ye tab bhi chalta hai jab values 10^9 tak hon aur size 10^9 ka array memory me kabhi na aaye.

Ek teesra tareeka bhi sorted list use karta hai: har position i ke liye, i ke baad wali positions me T − a_i ko binary search karo. Ye n searches hain, har ek lagbhag 18 kadam, phir se O(n log n), aur sirf daayein dhoondhne se i aur j alag rehte hain.

Hum yahan `seen` array use karte hain kyunki values chhoti hain, ye likhne me chhota hai, aur bina sort ke O(n + 10^6) hai.

## Code likho

Agar examples aur pseudocode saaf hain, to ye hissa aasan hai. Pehle sanity checks:

- Kya `seen` me **10^6 + 1** cells hain, taaki `seen[1000000]` asli cell ho?
- Kya hum `seen[need]` padhne se **pehle** `need` ki range jaanchte hain?
- Kya hum `seen[x]` mark karne se **pehle** `seen[need]` jaanchte hain?
- Kya input tez padha gaya? 2 · 10^5 numbers: C++ me `ios::sync_with_stdio(false)` aur `cin.tie(nullptr)` lo; Java me `BufferedReader` ke saath `StreamTokenizer`, `Scanner` nahi.

[[code-tabs]]

Bhashaon par kuch baatein:

- **C++:** `vector<char>` har cell 1 byte leta hai, to 10^6 + 1 cells lagbhag 1 MB. `vector<bool>` bhi chalta hai aur aur kam leta hai, par padhne me thoda dheema hai.
- **Java:** `boolean[]` bhi har cell 1 byte, lagbhag 1 MB. `StreamTokenizer` numbers ko `double` me padhta hai, jo yahan har value ke liye exact hai (sab zyada se zyada 2 · 10^6 hain).
- **Python:** 10^6 + 1 zeros ka `bytearray` banana tez hai aur chhota hai. `False` values ki list bhi chalti hai, par lagbhag 8 MB leti hai.
- **JavaScript:** `Uint8Array` wahi idea hai: har cell 1 byte, zeros se bhara.

> **Note:** `seen` array banane ki keemat 10^6 + 1 kadam hai, tab bhi jab n = 2 ho. Isiliye time O(n + V) hai, jahan V = 10^6 sabse badi value hai. Yahan theek hai. Agar input me 10^4 tests hote, har ek size 10^6 ka naya array banata, to akele wahi 10^10 kadam hote.

## Jaancho aur seekho

Chalo code ko sample, `T = 10` aur `a = 3 8 5 2 7`, par chalate hain aur har kadam par `need` dekhte hain.

[[visual:pair-dry-run]]

Walk 7, 2, 5 aur 8 maangta hai. Pehle teen abhi nahi hain. 8 tab mark hua tha jab hum position 2 se guzre, to walk x = 2 par YES ke saath ruk jaata hai. Wo aakhri number, 7, ko dekhta bhi nahi.

**Time complexity (samay):** O(n + V), jahan V = 10^6: worst case me lagbhag 1.2 · 10^6 kadam. Pair loop O(n²) tha, lagbhag 2 · 10^10 kadam.

**Space complexity:** `seen` array ke liye O(V), lagbhag 1 MB, plus input ke liye O(n).

Dilchasp observations:

- **Partner fixed hai.** x aur T pata hon to akela partner T − x hai. Jo samasya "har pair jaancho" jaisi lagti thi, wo "har number par ek value jaancho" ban gayi.
- **Chhoti values ek tohfa hain.** "0 ≤ a_i ≤ 10^6" value ko khud array index banne deta hai. Jab values 10^9 tak hon, sorting lo, ya hash set, jo course me aage aata hai.
- **Do lines ka order sahi-galat tay karta hai.** Pehle jaancho, phir mark karo. Inhe ulta karo aur T / 2 ke barabar har x khud se mil jaata hai.
- **Memory bhi time wale budget idea par chalti hai.** 10^6 + 1 bytes lagbhag 1 MB hai, 256 MB se bahut kam. 10^9 cells ka array 1 GB hoga aur fit nahi hoga.

Humne kaise test kiya:

- Brute force ne bahut si chhoti random lists par tez hal ko jaancha.
- Aisi lists jahan T / 2 ek baar aata hai (jawab NO) aur do baar (jawab YES).
- T kuch values se chhota, to T − x negative, aur T 2 · 10^6 ke paas, to T − x 10^6 se upar.
- Sabse badi values, 10^6 + 10^6 = 2 · 10^6, jinhe array ka aakhri cell chahiye.
- Badi lists jinka jawab NO hai, ya jinka akela pair bilkul aakhir me hai, taaki pair loop ko sab jaanchna pade.

Aam galtiyan:

- Har pair jaanchna (bahut dheema).
- Jaanchne se pehle mark karna, ya saari values pehle mark karna, jisse number khud se pair ho jaata hai.
- Range check ke bina `seen[T - x]` padhna.
- Array ka size 10^6 + 1 ki jagah 10^6 rakhna.
- Java me 2 · 10^5 numbers ke liye `Scanner` use karna.

Is chapter ke related sawaal: `closest-two-scores` (ek aur "har pair" wala sawaal jahan sorting use O(n log n) tak laati hai) aur `triple-sum-small` (jahan n itna chhota hai ki triple loop chal jaata hai).

Interview follow-ups:

- **Agar do positions print karni hon?** Array me true ki jagah position rakho: `pos[v]` = value v ki sabse nayi position. Jab `pos[need]` set ho, use current position ke saath print karo.
- **Agar pairs ginne hon?** true ya false ki jagah har value ki ginti rakho. Har x ke liye jawab me `cnt[T - x]` jodo, phir `cnt[x]` me 1 jodo. `T = 10` aur `a = 5 5 5` par pehla 5 0 jodta hai, doosra 1 aur teesra 2: 3 pairs, jo sahi hai, kyunki 3 paanch 3 · 2 / 2 = 3 pairs dete hain. 64-bit jawab lo: 2 · 10^5 barabar values aur T us value ka double ho to lagbhag 2 · 10^10 pairs hain, jo `int` ke paar hai.
- **Agar values 10^9 tak ho saktin?** Array ko 10^9 cells chahiye, lagbhag 1 GB. Sort karke do ungliyan lo, ya hash set.
- **Agar values negative ho saktin, maan lo −10^6 se 10^6?** Unhe shift karo: value v ko cell v + 10^6 par rakho. Tab array ko 2 · 10^6 + 1 cells chahiye.

**Revision card:** x ka partner T − x; `seen[0..10^6]` ke saath baayein se daayein chalo; range jaancho, phir `seen[need]` jaancho, phir `seen[x]` mark karo; O(n + V) time; pair loop 2 · 10^10 kadam hai aur TLE hota hai.

**Jab values chhoti hon, har value ko uska apna pata do, aur pairs ki khoj har number par ek nazar ban jaati hai.**
