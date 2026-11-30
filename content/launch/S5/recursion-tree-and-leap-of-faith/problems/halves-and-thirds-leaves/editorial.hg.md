## Samasya

**`n` students ka group, jab tak usme kam se kam 2 students hain, `floor(n / 2)` aur `floor(n / 3)` students me tootta hai. 0 ya 1 ke groups ruk jaate hain aur leaves hain. Har `n` ke liye tree ke leaves gino. Ise ek recursive function `countLeaves(n)` se likho.**

```text
Input    Output
2        1
1        4
6
```

`1` toot nahi sakta: wahi akela leaf hai. `6` tootkar `3` aur `2` banta hai; `3` tootkar `1` aur `1`; `2` tootkar `1` aur `0`. Leaves 1, 1, 1 aur 0 hain: 4 leaves.

## Samasya samjho

Turant code par mat koodo. Agar pehle ek system se samasya samjhoge, to baad me galti kam hogi.

> **Note:** Interview me code likhne se pehle apne sawaal poochho. Yahan sab kuch tay karne wala sawaal hai: "kaunse groups leaves hain?" Jawab hai "0 **aur** 1". Is samasya ke aadhe galat jawab in dono me se ek ko bhoolne se aate hain.

Chalo statement ko uske **key hisson** me todte hain:

- Group **tabhi tootta hai jab usme kam se kam 2 students hon**.
- Do hisse `n / 2` aur `n / 3` hain, dono **neeche round** (integer division).
- Hisson ka jod `n` nahi hota. Students chhoot jaate hain. Ye theek hai; unka hisaab hume kabhi nahi rakhna.
- **Leaf** wo group hai jiska size **0 ya 1** hai. 0 ka group bhi leaf hai: wo tree me banta hai.
- Hum **sirf leaves** ginte hain, saare groups nahi.
- `countLeaves` **recursive** hona chahiye.

Koi logic likhne se pehle, chalo function ka dhaancha likh lete hain jise hum bharenge:

```cpp
int countLeaves(int n) {
    // base case: a group that cannot split is one leaf
    // recursive case: the leaves of the two parts, added up
}
```

Har line abhi nahi pata. Par ye pata hai ki ye ek size leta hai, ek ginti lautata hai, aur chhote sizes par khud ko bulata hai.

### Input ke baare me sawaal

- Kya `n` 1 ho sakta hai? **Haan.** Jawab 1 hai.
- Kya `n` 0 ho sakta hai? **Nahi**, input 1 se shuru hota hai. Par 0 tree ke **andar** aata hai (`2` tootkar `1` aur `0` banta hai).
- `n` kitna bada hai? **`10^8` tak.**
- Kitne tests? **5 tak**, aur saare `n` ka jod zyada se zyada `10^8` hai.

### Tree ke baare me sawaal

- Kya har shaakha khatam hoti hai? **Haan.** `n ≥ 2` ke liye `n / 2` aur `n / 3` dono `n` se chhote hain, to sizes girte rehte hain jab tak 0 ya 1 na ho jaayein.
- Tree kitna gehra hai? Sabse gehri shaakha aadhi hoti rehti hai: lagbhag `log2 n` levels. `10^8` ke liye ye upar se neeche 27 levels hain, to stack par zyada se zyada 28 frames. Har language me **surakshit**.
- Jawab kitna bada hai? Hum neeche andaaza lagayenge; `10^8` ke liye ye 1693233 hai, jo `int` me aa jaata hai.

> **Note:** Tree ki gehraai aur tree ka size do alag sawaal hain. Ek tree uthla (28 levels) ho kar bhi million nodes rakh sakta hai. Gehraai stack tay karti hai; size time tay karta hai.

Ab input aur output samajh aa gaye. Chalo hal dhoondhte hain.

## Hal tak pahuncho

Pehle kuch examples dekhte hain.

```text
n = 1   ->  1 is a leaf                       ->  1
```

**Kyun ye example?** Ye ek saath base case bhi hai aur jaal bhi. Shuruaati group khud leaf hai, to jawab 1 hai, na 0 na 2.

```text
n = 6   ->  6 -> 3, 2
            3 -> 1, 1
            2 -> 1, 0       leaves: 1, 1, 1, 0  ->  4
```

**Kyun ye example?** Dono tarah ke leaves aate hain: 1 ke teen groups aur 0 ka ek group. Agar bhool gaye ki 0 leaf hai to 3 milega; agar 1 ko todne diya to 4 se zyada milega.

```text
n = 10  ->  10 -> 5, 3
            5 -> 2, 1
            2 -> 1, 0
            3 -> 1, 1       leaves: 1, 0, 1, 1, 1  ->  5
```

**Kyun ye example?** Tree **tedha** hai: baayein taraf (aadhe) daayein taraf (tihaai) se ek level zyada gehra jaata hai. Leaves alag-alag gehraai par hain, to unhe "2 ki power gehraai" jaise seedhe formula se nahi gin sakte.

Haath se chalane ke liye hum pehla sample (`1` aur `6`) lenge: ye pehle akela base case dikhata hai, phir dono tarah ke leaves wala ek chhota tree.

Kuch observations:

- Kisi group ke leaves theek **uske pehle hisse ke neeche ke leaves plus doosre hisse ke neeche ke leaves** hain. Koi leaf dono hisson me nahi aata, aur koi leaf chhootta nahi.
- Jo group toot nahi sakta wo theek ek leaf deta hai: khud.
- Alag shaakhayein **ek hi size** tak pahunch sakti hain. 6 ke tree me size 1 teen baar aata hai. Hum follow-ups me iske paas wapas aayenge.

### Brute force

Sabse seedha idea hai bina recursion ke **tree me ghoomna**. Group sizes ki ek queue rakho jo abhi intezaar me hain. `n` se shuru karo. Ek size nikaalo; agar wo 0 ya 1 hai, to ek leaf gino; warna uske do hisse andar daalo.

```python
queue = deque([n])
leaves = 0
while queue:
    g = queue.popleft()
    if g <= 1:
        leaves += 1
    else:
        queue.append(g // 2)
        queue.append(g // 3)
```

Ye sahi hai: tree ka har group queue se ek baar guzarta hai. Par queue ek saath tree ka poora level rakhti hai. `n = 10^8` ke liye tree ke sabse chaude level me 863820 groups hain, to queue ko lagbhag ek million entries chahiye. Aur idea ko jitna code chahiye usse zyada code bhi hai.

Ek aur idea jo log aazmate hain wo hai ek **table**: 0 se `n` tak har `m` ke liye `leaves[m]`, chhote se bade ki taraf bhara hua. Ye bhi sahi hai, par `n = 10^8` ke liye table me `10^8` entries hain, lagbhag 400 MB ke `int`s, memory limit se bahut upar. Aur unme se zyadatar entries tree kabhi use nahi karta. Ye idea jeb me rakho; iska ek samajhdaar roop follow-ups me wapas aata hai.

### Optimal

Chalo **leap of faith** lete hain. Maan lo `countLeaves(m)` pehle se `n` se chhote har `m` ke liye `m` ke group ke neeche ke leaves lautata hai. To `n` ke liye:

- **Base case:** `n <= 1`. Group toot nahi sakta. `1` lautao.
- **Recursive case:** group `n / 2` aur `n / 3` me tootta hai. `countLeaves(n / 2) + countLeaves(n / 3)` lautao.

```python
def count_leaves(n):
    if n <= 1:
        return 1
    return count_leaves(n // 2) + count_leaves(n // 3)
```

Ye sahi kyun hai? Chalo waise tark karte hain jaise induction se proof hota hai. Sizes 0 aur 1 ke liye function 1 lautata hai, aur aise group ka tree ek akela leaf hai: sahi. Ab koi bhi `n ≥ 2` lo aur maan lo function har chhote size ke liye sahi hai. `n` ka tree upar ka node hai jiske baayein `n / 2` ka tree latka hai aur daayein `n / 3` ka tree. Upar ka node leaf nahi hai, to `n` ke tree ke leaves baayein tree ke leaves aur daayein tree ke leaves milakar hain. Hamari maanyata se dono calls unhe sahi ginti hain, to unka jod sahi hai. Isse har `n` dhak jaata hai.

Humne calls ko neeche tak follow nahi kiya. Humne sirf do cheezein jaanchi: base case sahi hai (0 ya 1 ka group ek leaf hai), aur combine kadam sahi hai agar chhoti calls sahi hain (poore ke leaves = baayein hisse ke leaves + daayein hisse ke leaves). Dono hisse `n` se chhote hain, to calls ko khatam hona hi hai.

#### n = 10 ka recursion tree

Chalo har call banate hain. Har node `countLeaves` ki ek call hai; uske paas ka number wo hai jo wo lautati hai.

```text
                    10 (5)
                 /         \
             5 (3)          3 (2)
            /     \        /     \
        2 (2)    1 (1)  1 (1)   1 (1)
       /     \
   1 (1)    0 (1)
```

Return values neeche se upar padho: `0` aur `1` har ek 1 dete hain, to `2` 2 deta hai. `5` 2 + 1 = 3 deta hai. `3` 1 + 1 = 2 deta hai. `10` 3 + 2 = 5 deta hai.

#### n = 6 ke stack frames, kadam-kadam

Yahan sample `6` ka run hai jaisa call stack use dekhta hai. Indentation gehraai hai.

```text
countLeaves(6)  calls countLeaves(3)
  countLeaves(3)  calls countLeaves(1)
    countLeaves(1)  leaf, returns 1
  countLeaves(3)  half = 1, calls countLeaves(1)
    countLeaves(1)  leaf, returns 1
  countLeaves(3)  third = 1, returns 1 + 1 = 2
countLeaves(6)  half = 2, calls countLeaves(2)
  countLeaves(2)  calls countLeaves(1)
    countLeaves(1)  leaf, returns 1
  countLeaves(2)  half = 1, calls countLeaves(0)
    countLeaves(0)  leaf, returns 1
  countLeaves(2)  third = 1, returns 1 + 1 = 2
countLeaves(6)  third = 2, returns 2 + 2 = 4
```

Stack par ek saath zyada se zyada 3 frames hain (`6`, `3`, `1`), jabki kul 7 calls hoti hain.

#### Calls banaam leaves

Program kitni calls karta hai? Tree ka har node ek call hai. Nodes do tarah ke hain:

- **leaves**: `L`, yahi jawab hai;
- **andar ke groups**: jo toot-te hain. Unki ginti ko `I` kaho.

Har andar ke group ke **theek 2 bachche** hain, aur upar wale ke alawa har node theek ek andar ke group ka bachcha hai. To bachchon ki ginti `2 · I` hai, aur ye "saare nodes minus upar wala" bhi hai: `L + I − 1`. `2 · I = L + I − 1` se `I = L − 1` milta hai, to

```text
calls = L + I = 2 · L - 1
```

`n = 6` se jaancho: 4 leaves, 3 andar ke groups (`6`, `3`, `2`), 7 calls = 2 · 4 − 1. `n = 10` ke saath: 5 leaves, 4 andar ke groups, 9 calls. Ye har us recursion ke liye kaam ki baat hai jisme har andar ke node par theek do calls hon: **leaves gino, aur calls pata chal jaati hain**.

> **Note:** time = (calls ki ginti) × (har call ka kaam). Yahan har call ek comparison aur ek jod karti hai, to time lagbhag `2 · L` chhote kadam hai. Time jaanne ke liye hume jaanna hai ki `L` kitna bada hai.

#### Tree kitna bada hai?

Chalo bade `n` ke liye `L`, leaves ki ginti, ka andaaza lagate hain.

- **Ek upari seema.** Baayein shaakha aadhi hoti hai: lagbhag `log2 n` levels ke baad wo 1 par pahunchti hai. Agar **har** shaakha itni gehri jaati aur har level bhara hota, to tree me lagbhag `2^(log2 n) = n` leaves hote. Tihaai wali shaakhayein chhoti hain, to `L` lagbhag `n` se kam hai.
- **Ek nichli seema.** Daayein shaakha 3 se bhaag hoti hai: wo lagbhag `log3 n` levels ke baad 1 par pahunchti hai. Har shaakha kam se kam itni gehri hai, to pehle `log3 n` levels bhare hain, jo kam se kam `2^(log3 n) = n^0.63` leaves dete hain.
- **Sach beech me hai.** Andaaza lagao `L(n) ≈ c · n^p`. Niyam `L(n) = L(n / 2) + L(n / 3)` ban jaata hai `c · n^p = c · (n/2)^p + c · (n/3)^p`, to `1 = (1/2)^p + (1/3)^p`. `p = 1` aazmao: 1/2 + 1/3 = 0.83, bahut chhota. `p = 0.5` aazmao: 0.71 + 0.58 = 1.29, bahut bada. Gap ko kuch baar aadha karne se `p ≈ 0.79` milta hai.

To tree me mote taur par `n^0.79` leaves hain. Aisa andaaza kaam kyun karta hai? Kyunki niyam har paimaane par ek jaisa dikhta hai: bada group do groups me tootta hai jo uske aadhe aur tihaai hain, aur wo bhi waise hi toot-te hain. Jab koi ginti "poora do chhote kiye gaye copies ka jod hai" maanti hai, to `n` ki ek power aazmane ki sabse swabhavik shakal hai, aur equation batata hai kaunsi power.

Chalo ek chhoti value par haath se andaaza jaanchte hain. `n = 100` ke liye andaaza `100^0.79` lagbhag 38 hai, aur asli ginti 33 hai. Andaaza kareeb hai, thoda zyada, kyunki neeche round karna har hisse ko theek aadhe ya tihaai se thoda chhota bana deta hai. Ye tay karne ke liye kaafi hai ki program tez hai ya dheema, aur andaaze ka kaam bas yahi hai.

Yahan asli numbers hain:

```text
n            leaves L     calls 2L - 1
10           5            9
100          33           65
1000         200          399
10^4         1137         2273
10^5         7588         15175
10^6         46889        93777
10^7         270854       541707
10^8         1693233      3386465
```

`10^8` ke liye program 3.4 million calls karta hai, `10^8` nahi. `n` ke jod ki seema `10^8` hone par sabse bura input `2 · 10^7` ki paanch shuruaatein hai, kul lagbhag 2.3 million leaves aur 4.7 million calls. Ye limit ke kaafi andar hai, Python me bhi. **Seekh: recursion ko dheema maanne se pehle tree ke size ka andaaza lagao.**

#### Galat raaste jo dekhne chahiye

Pehla galat raasta base case hai. Bahut log "0 par ruko" likhte hain:

```python
def count_leaves(n):
    if n == 0:
        return 1
    return count_leaves(n // 2) + count_leaves(n // 3)
```

Ye phir bhi khatam hota hai, kyunki 1 tootkar `0` aur `0` banta hai. Par ab 1 ka har group **do** leaves ginta hai. `n = 1` ke liye ye 2 print karta hai, aur `n = 6` ke liye 4 ki jagah 7. **Seekh: base case theek wahi groups hone chahiye jinhe statement kehta hai ki toot nahi sakte; "0 ya 1" ko do cases ki tarah padho aur dono jaancho.**

Doosra galat raasta leaves ki jagah groups ginna hai:

```python
    return 1 + count_leaves(n // 2) + count_leaves(n // 3)
```

Wo `1 +` har todne par group ko khud ginta hai. Natija calls ki ginti hai, `2 · L − 1`: `n = 6` ke liye 7. Ye ek alag sawaal ka sahi jawab hai.

Teesra ek copy-paste hai: dono bachchon ke liye `n / 2` likhna. Tree ek poora aadha hone wala tree ban jaata hai, aur `n = 4` 3 ki jagah 4 print karta hai. Bade `n` ke liye ye bahut dheema bhi hai, kyunki poore aadha hone wale tree me lagbhag `n` leaves hote hain.

## Code likho

Agar examples aur plan ho gaye, to ye hissa aasan hai. Likhne se pehle kuch sanity checks:

- Kya base case `n <= 1` ke saath 0 aur 1 **dono** ko dhakta hai? Haan.
- Kya base case **1** lautata hai, 0 nahi? Haan: rukne wala group ek leaf hai.
- Kya bhaag **integer division** hain? Haan: Python me `//`, C++, Java aur C me `int` par `/`, aur JavaScript me `Math.floor`.
- Kya doosri call `n / 3` hai, doosra `n / 2` nahi? Haan.
- Kya hum sirf do results jodte hain, bina `1 +` ke? Haan.
- Kya jawab ka type kaafi bada hai? Zyada se zyada 1693233: `int` theek hai.
- Kya gehraai surakshit hai? Zyada se zyada 28 frames.

[[code-tabs]]

Dekho ye hissa kitna chhota hai. Asli kaam sochne me tha.

## Jaancho aur seekho

Chalo pehle sample par code ko chalte dekhte hain. Frames dikhate hain ki base cases 1 lautate hain, aur har todna wapas upar aate waqt apne hisson ke do jawab jodta hai.

[[visual:leaves-dry-run]]

### Time complexity kya hai?

Tree ke har node ke liye ek call, `2 · L − 1` calls, aur har ek me `O(1)` kaam. `L ≈ n^0.79` ke saath, Time complexity har shuruaat ke liye lagbhag `O(n^0.79)` hai, `n = 10^8` ke liye 3.4 million calls.

### Space complexity kya hai?

Sirf call stack: sabse gehri shaakha ke har level ke liye ek frame, lagbhag `log2 n + 1` frames, zyada se zyada 28. To `O(log n)`, brute force ki queue se bahut kam.

### Dilchasp observations

- **Gehraai** sabse dheere chhote hone wale raaste ke peeche chalti hai: aadha karne wali shaakha sabse lambi hai, to gehraai `log2 n` hai, jabki sabse chhoti shaakha `log3 n` hai.
- **Calls = 2 · leaves − 1** har us tree me sach hai jahan har andar ke node ke theek do bachche hon. Ise yaad rakho; ye "kitni calls?" ko "kitne leaves?" me badal deta hai.
- Tree ke sizes hamesha `n / (2^a · 3^b)` ki shakal ke hote hain, neeche round, kyunki `floor(floor(n / 2) / 3) = floor(n / 6)`. `10^8` ke liye 3.4 million nodes ke tree me sirf **192 alag sizes** hain. Wahi chhote sizes baar-baar gine jaate hain.
- Leaves barabar nahi baante: 1 ke groups 0 ke groups se zyada aam hain. `n = 10^6` ke liye size 1 ke 33517 leaves aur size 0 ke 13372 hain.

### Aam galtiyan

- Sirf 0 ko leaf banana, to 1 ka group `0` aur `0` me tootta hai.
- Base case me 0 lautana, jisse har jawab 0 ho jaata hai.
- Har todne par `1 +` jodna aur leaves ki jagah calls ginna.
- Dono bachchon ke liye `n / 2` lena.
- JavaScript me `Math.floor` bhoolna. Tab `n / 2` `2.5` jaisa fraction hai, sizes kabhi sahi poore numbers par nahi utarte, aur tree ki shakal alag hoti hai, to ginti galat aati hai.

### Edge cases jo hamare tests jaanchte hain

`n = 1` (shuruaat hi leaf), `n = 2` aur `n = 3` (pehle todne), 1 ki paanch shuruaatein, 2, 3 aur 6 ki powers, odd sizes jahan dono todne neeche round hote hain, sabse bada `n = 10^8`, aur `2 · 10^7` ki paanch shuruaatein jinka jod theek `10^8` hai.

### Interview follow-ups

- "`n = 10^18` ke liye tez banao." Har us size ka jawab yaad rakho jo tum hal kar chuke ho, size se leaves ke ek map me. Kyunki sirf kuch sau alag sizes aate hain, kaam million calls se ghatkar kuch sau reh jaata hai. Ye idea, memoization, tum agle stage me theek se padhoge; yahan itna dekhna kaafi hai ki ye **kyun** kaam karta hai: tree khud ko dohraata hai.
- "Andar ke groups gino." Wo `L − 1` hai.
- "Sirf size 0 ke leaves gino." Base case me `n == 0` ke liye 1 aur `n == 1` ke liye 0 lautao; combine kadam wahi rehta hai.

**Reflection naye idea ko purane se jodta hai: pichhle chapters me ek call ek aur call karti thi, aur kaam ek raaste ki lambai tha; yahan ek call do calls karti hai, kaam ek tree ka size hai, aur formula calls = 2 · leaves − 1 hume wo size khud jawab se bata deta hai.**
