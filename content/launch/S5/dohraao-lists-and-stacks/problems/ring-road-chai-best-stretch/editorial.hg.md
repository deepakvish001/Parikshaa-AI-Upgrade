## Samasya

**`n` stops ek ring par hain, aur stop `i` `a_i` rupaye kamata hai (shayad negative). Lagaatar `1` se `k` stops ka ek hissa chuno, clockwise, jo stop `n` se aage stop `1` me bhi ja sakta hai. Aisa hissa jo sabse bada total kama sake, uska total print karo.**

```text
Input          Output
6 3            7
3 -5 2 2 -4 4
```

Sabse achha hissa stop 6 aur phir stop 1 hai: 4 + 3 = 7. Ye list ka ant paar karta hai, jo allowed hai kyunki sadak ek ring hai.

## Samasya samjho

Chalo seedha solution par mat koodte hain. Jo student ek tez padhai ke baad typing shuru kar deta hai, wo aksar thodi alag samasya hal kar leta hai. Jo student pehle likhta hai ki kya poocha hai, kya diya hai aur kya galat ho sakta hai, wo kam galtiyan karta hai. Ye ek chhota system hai, aur isme bas kuch minute lagte hain. Ye revision ki samasya hai: kahani me kahin "prefix sum" ya "deque" nahi likha, to ye ideas hume khud dhoondhne honge.

> **Note:** Asli interview me yahi wo pal hai jab bolna chahiye. Kuch likhne se pehle interviewer se sawaal poochho. "Kya list khaali ho sakti hai?" "Kya numbers negative ho sakte hain?" "Kya jawab zero ho sakta hai?" Har jawab me das second lagte hain, aur har jawab solution badal sakta hai. Yahan hum dono role nibhate hain: sawaal hum poochhte hain aur jawab statement se hum dete hain.

### Statement, hisse-hisse me

Chalo statement ko uske **key hisson** me todte hain, aur dekhte hain ki har hisse ka solution ke liye kya matlab hai.

- **Stops ek ring banate hain.** Stop `n` ke baad stop `1` aata hai. Yaani "list ka ant" jaisi koi cheez nahi hai. Ek hissa 6 me se stop 5 par shuru ho sakta hai, phir stop 6, phir stop 1, phir stop 2. *Ye pehla jaal hai: array par seedha loop ant par ruk jaata hai, par ring nahi rukti.*
- **Hissa lagaatar stops ka run hai, clockwise, bina gap ke.** Raju koi stop chhod nahi sakta aur peeche mud nahi sakta. Jab hume pata ho ki hissa kahan shuru hota hai aur usme kitne stops hain, to hissa tay ho jaata hai.
- **Uski lambai kam se kam 1 aur zyada se zyada `k` hai.** To hissa kabhi khaali nahi hota, aur chhota ho sakta hai. Limit ek upar ki seema hai, koi target nahi. *Ye doosra jaal hai: "kam se kam 1" tay karta hai ki jab har stop nuksaan de to jawab kya hoga.*
- **`k ≤ n`.** To ek hisse me koi stop do baar nahi aata. Iska ye bhi matlab hai ki hissa ring par khud se kabhi nahi milta.
- **Kamaai negative ho sakti hai.** Ek aur stop jodne se total chhota ho sakta hai. To "lamba behtar hai" galat hai, aur koi bhi idea jo hisse ko lalchi tareeke se badhaye, khatre me hai.
- **Hum ek number print karte hain**, sabse bada total. Hissa print nahi karte. To ye mayne nahi rakhta ki kaun sa hissa wo total deta hai.

Kisi bhi logic se pehle, us function ki shakal likhte hain jise hum bharenge. Abhi uski body nahi pata. Par input, output aur unke types pata hain.

```cpp
long long bestStretch(const vector<int>& a, int k) {
    // return the biggest total of 1..k stops in a row around the ring
}
```

List `a` me `n` numbers hain, aur `n` hi `a.size()` hai, to use alag se nahi dete. Result `long long` hai, `int` nahi. Kyun, ye abhi dekhenge.

### Input ke baare me sawaal

Chalo numbers ki list ke baare me wahi aam sawaal poochhte hain. Har jawab ek shabd ya ek range hai. Sawaal chhote hain, par ek alag jawab poora solution badal sakta hai.

- **Kya list khaali ho sakti hai?** Nahi. `n ≥ 1`. Hamesha kam se kam ek stop hai, to jawab hamesha hai.
- **`k` kitna chhota ho sakta hai?** `k = 1` allowed hai. Tab har hissa ek akela stop hai, aur jawab sabse achha akela stop hai.
- **`k` kitna bada ho sakta hai?** `k = n` allowed hai. Tab poori ring bhi ek legal hissa hai.
- **Kya list sorted hai?** Nahi. Kamaai sadak ke kram me aati hai. Sort karne se kram toot jaata hai, aur "lagaatar" ka poora matlab hi kram hai.
- **Kya duplicates ho sakte hain?** Haan. Kai stops barabar kamaa sakte hain. Do barabar prefix sums aage dikhenge, aur hume tay karna hoga ki kaun sa rakhein.
- **Kya kamaai negative ho sakti hai?** Haan, `-10^5` tak.
- **Kya kamaai 0 ho sakti hai?** Haan.
- **Kya sab kamaai negative ho sakti hain?** Haan. Raju ko phir bhi ek stop par kaam karna hai.
- **Kya stop 1 khaas hai?** Nahi. Wo bas wo jagah hai jahan diary shuru hoti hai. Hissa kisi bhi stop se shuru ho sakta hai. Agar hum list ko ghuma dein, to jawab nahi badalta.

### Numbers ke baare me sawaal

- **Ek total kitna bada ho sakta hai?** Ek hisse me zyada se zyada `10^5` stops hain, aur har stop zyada se zyada `10^5` rupaye kamata hai. To total `10^5 · 10^5 = 10^10` tak ja sakta hai. 32-bit `int` sirf lagbhag `2.1 · 10^9` rakh sakta hai. To jawab ko 64 bits chahiye.
- **Madad karne wale sums kitne bade hote hain?** Aage hum lagbhag `2 · 10^5` stops ki line par kamaai jodenge. Ye running sums `2 · 10^10` tak ja sakte hain aur `-2 · 10^10` tak gir sakte hain. Inhe bhi 64 bits chahiye. *Helper array ka bhi ek type hota hai, aur wo overflow ho sakta hai chahe antim jawab na ho.*
- **Kya jawab negative ho sakta hai?** Haan, jab har stop nuksaan de.
- **Kya jawab zero ho sakta hai?** Haan, jaise jab har stop 0 kamaye. Par zero ek asli hisse se aana chahiye, "kisi stop par kaam na karne" se kabhi nahi.

### Output ke baare me sawaal

- **Hum kitne numbers print karte hain?** Ek.
- **Kya hamesha jawab hota hai?** Haan. Kam se kam ek hissa hai, to maximum hai.
- **Agar kai hisse wahi total dein?** Hum sirf total print karte hain, to farak nahi padta ki wo kaun sa hissa tha.

> **Note:** Numbers me do chupchaap jaal hain. Pehla, "kam se kam ek stop" ka matlab hai ki jawab 0 se shuru **nahi** hona chahiye. Agar hota hai, to nuksaan wali ring 0 print karegi, jo khaali hisse ki kamaai hai, aur wo allowed nahi hai. Jawab ko minus infinity se, ya pehle asli total se shuru karo. Doosra, har sum, helper sums samet, 64-bit hona chahiye. Dono galtiyan wo samples paas kar leti hain jo zyada log pehle try karte hain, aur dono hidden tests me fail hoti hain.

Ab hume input aur output samajh aa gaye, aur jaal bhi pata hain. Basic tasveer saaf hai, to chalo solution dhoondhte hain.

> **Note:** Agar samasya ki tumhari tasveer galat hai, to aage kuch bhi use theek nahi kar sakta. Yahan do minute aur lagana behtar hai, bajaye baad me bees minute galat samasya ke solution par lagane ke. Agar submit karne ke baad koi test fail ho, to pehle in sawaalon par wapas aao. Bahut baar jawab yahin pehle se likha hota hai.

## Hal tak pahuncho

Ye sabse lamba hissa hai, aur yahi hissa maayne rakhta hai. Yahan hum final program nahi likhenge; code ke chhote tukde bas har idea dikhate hain. Hum examples dekhenge, jo sab me sach hai wo dhoondhenge, aur un facts se solution banayenge.

Is samasya me teen ideas ek saath judenge: **ring ko kholkar kaatna**, **hisse ko ek antar me badalna**, aur **sliding window ka sabse chhota value rakhna**. Hum unhe ek-ek karke dhoondhenge, aur har ek example se aayega, yaad se nahi.

### Chalo kuch examples dekhte hain

Examples ka achha set me ek aasaan example hota hai, ek tricky, ek edge case, aur jab ho sake to ek aisa case jahan obvious idea fail ho. Chalo paanch chunte hain.

```text
n = 4, k = 2, a = 1 1 1 1   ->  2
```

**Kyun ye example?** Ye sabse aasaan hai, aur ye dikhata hai ki limit `k` kya karti hai. Har stop 1 kamata hai, to lamba behtar hai, aur sirf `k` use rokta hai. Sabse achhe hisse me theek 2 stops hain: 2. Agar program ek stop zyada andar aane de, to wo 3 print karta hai. Agar ek kam, to 1. To ye chhota example turant bata deta hai ki hamari window ki chaudai sahi hai ya nahi.

```text
n = 6, k = 3, a = 3 -5 2 2 -4 4   ->  7
```

**Kyun ye example?** Ye hamara pehla sample hai, aur isme **ring** hai. List ke andar sabse achha hissa stops 3 aur 4 hain: 2 + 2 = 4. Par ring ka sabse achha hissa stop 6 aur phir stop 1 hai: 4 + 3 = 7. Wo list ke ant se bahar jaata hai aur shuru par wapas aata hai. Jo solution ring bhool jaata hai wo 4 print karta hai. Saath hi, yahan sabse achhe hisse me 2 stops hain, jabki `k = 3`. To limit hamesha poori use nahi hoti.

```text
n = 4, k = 2, a = -3 -1 -4 -2   ->  -1
```

**Kyun ye example?** Ye hamara doosra sample hai, aur ye **koi achha jawab nahi** wala case hai. Har stop nuksaan deta hai. Raju ko kam se kam ek stop par kaam karna hai, to jawab sabse kam bura stop hai, yaani stop 2: -1. Jo solution apna jawab 0 se shuru karta hai wo 0 print karta hai, aur 0 kuch bhi kaam na karne ki kamaai hai.

```text
n = 6, k = 6, a = 2 -3 2 -3 2 -3   ->  2
```

**Kyun ye example?** Yahan limit `k` poori ring jitni badi hai, par lamba hissa bura hai. Har baar jab hum `2` ke baad `-3` jodte hain, total gir jaata hai. Sabse achha hissa ek akela stop hai jisme `2` hai. To "jitne stops allowed hain utne lo" galat idea hai, aur ye example use chhote numbers se dikhata hai.

```text
n = 7, k = 3, a = 4 -6 5 -2 -3 6 -1   ->  9
```

**Kyun ye example?** Ye random jaisa dikhne wala example hai jisme sab kuch mila hua hai: achhe stops, bure stops, ek wrap, aur ek window jo purani shuruaaton ko bhoolti hai. Ye koi khaas case nahi hai; hidden test aisa hi dikhta hai. Sabse achha hissa stops 6, 7 aur 1 hain: 6 - 1 + 4 = 9, aur wo wrap karta hai. Hum ise poora trace karenge, kyunki yahi wo example hai jo hum chunte hain.

### Wo example jo hum chunte hain

Hum aakhri wala chunte hain, `n = 7, k = 3, a = 4 -6 5 -2 -3 6 -1`. Kyun?

- Iska **jawab wrap karta hai**, to ye ring ko cover karta hai.
- Isme negative stops hain, positive stops hain, aur koi zero nahi, to koi case chhupa nahi hai.
- Sabse achha hissa saare `k = 3` stops use karta hai, to limit sach me maayne rakhti hai.
- Ye na bahut chhota hai na bahut bada. Saat numbers dimaag me aa jaate hain, aur hum sabko ek line me likh sakte hain.

Baaki examples bekaar nahi gaye. Hum har ek par wapas aayenge, kyunki har ek ek jaal ko check karta hai.

### Hum kya notice karte hain

Speed ke baare me sochne se pehle, chalo likhte hain ki kya sach hai.

- **Jawab kam se kam sabse achhe akele stop jitna hai.** Ek akela stop legal hissa hai, kyunki `k ≥ 1`. To jawab kabhi sabse bade `a_i` se chhota nahi hota.
- **Jawab zyada se zyada `k · 10^5` hai**, kyunki ek hisse me zyada se zyada `k` stops hain aur har stop zyada se zyada `10^5` kamata hai. Isi liye total `10^10` tak pahunch sakta hai.
- **Hume har stop ko kam se kam ek baar dekhna hi hoga**, kyunki sabse achha hissa kahin bhi ho sakta hai. To samay kam se kam `O(n)` hai.
- **Ek hissa do numbers se tay hota hai**: wo kahan shuru hota hai, aur usme kitne stops hain. `n` shuruaaten aur `k` tak lambaiyan hain, to zyada se zyada `n · k` hisse hain. Yahi search space ka size hai.
- **Ring ko ghumane se jawab nahi badalta.** Samasya me koi khaas stop nahi hai.
- **`k = n` ho to har shuruaat ek poori-ring ka hissa deti hai jiska total wahi hai.** Kai alag shuruaaten ek hi total deti hain. Ye ishara hai ki hissa aur uski shuruaat utne alag nahi hain jitne dikhte hain.

> **Note:** Abhi ye tay mat karo ki kaun si observation kaam aayegi. Sab likh lo. Asli interview me inhe zor se bolna interviewer ko ye bhi dikhata hai ki tum code se pehle sochte ho. Kuch use hongi, kuch phenk di jaayengi. Ye normal hai.

### Brute force

Pehla idea wo hai jo kisi ko bhi aata hai. Har shuruaat try karo, aur har shuruaat ke liye har lambai try karo.

Chalo hamare chune example ke index 0 se haath se karte hain. Numbers `4 -6 5 -2 -3 6 -1` hain, aur `k = 3`.

```text
start 0 (stop 1):  4                         = 4
                   4 - 6                     = -2
                   4 - 6 + 5                 = 3
start 1 (stop 2): -6                         = -6
                  -6 + 5                     = -1
                  -6 + 5 - 2                 = -3
start 2 (stop 3):  5                         = 5
                   5 - 2                     = 3
                   5 - 2 - 3                 = 0
start 3 (stop 4): -2                         = -2
                  -2 - 3                     = -5
                  -2 - 3 + 6                 = 1
start 4 (stop 5): -3                         = -3
                  -3 + 6                     = 3
                  -3 + 6 - 1                 = 2
start 5 (stop 6):  6                         = 6
                   6 - 1                     = 5
                   6 - 1 + 4                 = 9    (wraps: stop 6, 7, 1)
start 6 (stop 7): -1                         = -1
                  -1 + 4                     = 3
                  -1 + 4 - 6                 = -3   (wraps: stop 7, 1, 2)
```

In 21 totals me sabse bada 9 hai, stop 6 se shuru hone wale hisse se. Code me `% n` ring sambhalta hai, aur hum ek-ek stop jodte hain, to har kadam `O(1)` ka hai.

```python
best = None
for start in range(n):
    total = 0
    for length in range(1, k + 1):
        total += a[(start + length - 1) % n]
        if best is None or total > best:
            best = total
```

Ye sahi hai, aur ye hamari file `brute.py` hai. Dhyan do ki `best` `None` se shuru hota hai, 0 se nahi. Ye bhi dekho ki humne har lambai ke liye `a[start]` dobara **nahi** jodi; humne ek running total rakha. Ye pehli chhoti bachat hai: lambai 3 ka kaam lambai 2 ke kaam ko dobara use karta hai.

### Complexity ka box

Chalo dekhte hain ki numbers kya allow karte hain. Input me `n = 10^5` aur `k = 10^5` ho sakte hain, aur time limit lagbhag ek second hai, jo C++ ke liye lagbhag `10^8` se `10^9` simple steps hai.

| Samay | `n = 10^5` ke liye steps | Verdict | Aam taur par iska matlab |
|---|---|---|---|
| `O(n · k)` | `10^10` tak | bahut slow | har shuruaat aur har lambai try karo |
| `O(n log n)` | lagbhag `1.7 · 10^6` | theek | sort, heap, ya binary search |
| `O(n)` | `10^5` se `2 · 10^5` | theek | stack, queue ya deque ke saath ek pass |
| `O(log n)` | lagbhag 17 | zaroori nahi | closed formula ya binary search |

Hamara brute force pehli row hai. `n = 10^5` aur `k = 5 · 10^4` ke liye ye `5 · 10^9` steps hain. Hamare apne tests me aise sizes jaan-boojh kar hain, to brute force time se bahar ho jaayega.

To target doosri ya teesri row hai. Agar hume `O(n log n)` mile, to hum pass hote hain. Agar `O(n)` mile, to gunjaish ke saath pass hote hain.

> **Note:** Perfect solution ka intezaar mat karo. Interview me bolo: "Brute force `O(n · k)` hai. Ye sahi hai par `10^5` par bahut slow hai. Dekhta hoon ki ye kya dohraata hai." Sirf ye ek vaakya number dilata hai: tumne ek solution ka naam liya, uski cost batayi, aur sudhaarne ka rasta bataya.

### Brute force kahan khud ko dohraata hai?

Upar ki table dekho. Stop 5 se shuru hone wali shuruaat `-3`, `-3 + 6`, `-3 + 6 - 1` nikalti hai. Stop 6 se shuru hone wali `6`, `6 - 1`, `6 - 1 + 4` nikalti hai. Dono shuruaaten stops 6 aur 7 baant-ti hain, par unhe zero se dobara jodti hain.

Ek hisse ka total ek list ke ek **hisse ka sum** hai. Jab bhi hum ek hi list ke kai hisson ka sum karte hain, dohrana rokne ka ek standard tool hai: **prefix sum**.

Maano `P[j]` pehle `j` numbers ka sum hai, aur `P[0] = 0`. Tab position `s` se position `j - 1` tak (zero-based) ka hissa `P[j] - P[s]` kamata hai. Uski lambai `j - s` hai. Chalo hamare chune example par check karte hain. `4 -6 5 ...` ke prefix sums `P[0] = 0`, `P[1] = 4`, `P[2] = -2`, `P[3] = 3` se shuru hote hain. Hissa `-6 5` positions 1 aur 2 par hai, to wo `P[3] - P[1] = 3 - 4 = -1` kamata hai. Aur sach me `-6 + 5 = -1`. Hisse me `3 - 1 = 2` stops hain, aur sach me 2 hain.

Ab har hissa ek baar ki taiyari ke baad `O(1)` ka hai. Par abhi bhi `n · k` hisse hain, to humne bas kharch jodne se chunne par la diya. Hume ek idea aur chahiye.

### Ek aur idea: ant pakdo

Shuruaat ko pakad kar hisse ko badhane ki jagah, **ant `j` ko pakdo** aur poochho: kaun si shuruaat sabse achhi hai?

Position `j` se theek pehle khatam hone wala hissa `P[j] - P[s]` kamata hai. Lambai `j - s` hai, aur wo 1 aur `k` ke beech honi chahiye. To `s` `j - k` se `j - 1` tak koi bhi number ho sakta hai. Ek pakde hue `j` ke liye `P[j]` tay hai. Antar ko sabse bada banane ke liye hume `P[s]` sabse **chhota** chahiye.

To: **har ant `j` ke liye, wahan khatam hone wala sabse achha hissa `P[j]` minus `j - k` se `j - 1` tak ke `s` me sabse chhota `P[s]` hai.**

Aur jawab sab `j` par inme se sabse bada hai.

Dekho jab `j` ek se badhta hai to `s` ke saath kya hota hai: range `j - k .. j - 1` ek kadam daayen khisakti hai. Ek shuruaat baayen se nikalti hai, ek daayen se aati hai. Ye ek **sliding window** hai, aur hume uska **minimum** chahiye.

> **Note:** Ye key step hai, aur ise do baar padhna chahiye. Sawaal "kaun sa hissa behtar hai?" (do chunav: shuruaat aur lambai) se badalkar "ek window me sabse chhota prefix sum kaun sa hai?" (akele numbers ke baare me ek sawaal) ban gaya. Jodiyon ke sawaal ko akele values ke sawaal me badalna array samasyaon me bahut aam chaal hai.

### Ring, ek baar phir

Hume abhi bhi wrap sambhalna hai. "Stop 6, stop 7, stop 1" jaisa hissa list ke ant se bahar nikalta hai. Ilaaj seedha hai. List ko do baar likho, ek copy ke baad doosri:

```text
4 -6 5 -2 -3 6 -1 | 4 -6 5 -2 -3 6 -1
```

Ab "stop 6, stop 7, stop 1" saaf hai: lambi line ke positions 5, 6 aur 7 (zero-based). Aam taur par, **ring ke har hisse, jisme zyada se zyada `k ≤ n` stops ho, wo lambi line ka ek seedha hissa hai jo pehli copy me shuru hota hai.** Shart `k ≤ n` hi doosri copy ko kaafi banati hai: hisse ko teesri copy kabhi nahi chahiye, kyunki usme `n` se zyada stops nahi hote.

Hume poori doosri copy bhi nahi chahiye. Ek hissa position `0` se `n - 1` me shuru hota hai aur usme zyada se zyada `k` stops hain, to wo zyada se zyada position `n - 1 + k - 1` par khatam hota hai. To lambi line ke pehle `m = n + k - 1` numbers kaafi hain. Hamare example ke liye `m = 7 + 3 - 1 = 9`.

### Lubhaane wale galat mod

Ab hamare paas "ant pakdo, window me sabse chhota prefix sum lo" ka idea hai. Ise banane se pehle, chaar aise ideas dekhte hain jo utne hi achhe dikhte hain, aur dekhte hain ki har ek kahan toot-ta hai. Ye do tarah se kaam aata hai: interview me bachata hai, aur dikhata hai ki har idea statement ka kaun sa hissa bhool jaata hai.

#### Galat mod 1: theek `k` stops ki window

"Limit `k` hai, to `k` stops ki ek window ring par khisakao aur sabse bada sum rakho." Isse code karna aasaan hai aur ye tez hai. Chalo pehle sample par try karte hain, `n = 6, k = 3, a = 3 -5 2 2 -4 4`. 3 stops ki chhe windows ye hain:

```text
3 -5 2    = 0
-5 2 2    = -1
2 2 -4    = 0
2 -4 4    = 2
-4 4 3    = 3
4 3 -5    = 2
```

Sabse bada 3 hai. Sahi jawab 7 hai.

**Par ye galat jawab deta hai!** Sabse achhe hisse me sirf 2 stops hain (stop 6 aur stop 1). Teesra stop jodna, stop 2 ka `-5`, use bura bana deta hai, aur theek 3 ki window ko use lena hi padta hai. Doosre sample (`-3 -1 -4 -2`, `k = 2`) par windows `-4`, `-5`, `-6`, `-5` hain, to ye idea -4 print karta hai, aur sahi jawab -1 hai.

**Seekh:** "zyada se zyada `k`" aur "theek `k`" ek nahi hain. Jab numbers negative ho sakte hain, to chhota hissa jeet sakta hai. Window ko saari mumkin *shuruaaten* cover karni chahiye, ek lambai tay nahi karni chahiye.

#### Galat mod 2: Kadane, kisi bhi lambai ka sabse achha hissa

"Kadane ka algorithm ek pass me kisi bhi lambai ka sabse achha hissa dhoondhta hai. Ring ke liye ek jaani-maani trick hai: sabse achha wrap karne wala hissa poora total minus andar ka sabse bura hissa hota hai. Chalo wahi use karte hain." Ye achha tool hai, par ye ek alag sawaal ka jawab deta hai. Chalo ise `n = 4, k = 2, a = 1 1 1 1` dete hain. Bina limit ke sabse achha hissa poori ring hai: 4. Sahi jawab 2 hai, kyunki Raju zyada se zyada 2 stops par kaam kar sakta hai.

**Par ye galat jawab deta hai!** Kadane ka idea hisse ki lambai kabhi dekhta hi nahi. Use "zyada se zyada `k`" jaanna padta, aur use rakhne ki koi jagah nahi hai. Ring ke bina seedhi line par bhi ye yahan 4 print karta hai.

**Seekh:** jo tool limit **ke bina** wali samasya ke liye sahi hai, wo limit **ke saath** wali samasya ke liye sahi nahi hai. Constraints ki list padho, aur poochho ki kaun sa tool har ek ko dekh sakta hai. Kadane negatives aur rings (trick ke saath) dekh sakta hai. Wo `k` nahi dekh sakta. Hum Kadane ko ant me ek variant me use karenge, jahan `k = n` hai, kyunki wahan wo sahi hai.

#### Galat mod 3: ring bhool jaana

Maano hum prefix sums aur window banate hain, par sirf list ke `n` numbers par, lambi line par nahi. Pehle sample par, list ke andar sabse achha hissa stops 3 aur 4 hain: 2 + 2 = 4. Wrap karne wala hissa, stop 6 aur stop 1, kabhi dikhta hi nahi. Hamara program 4 print karta hai.

**Par ye galat jawab deta hai!** Sahi jawab 7 hai.

**Seekh:** "stop `n` ke baad stop `1` aata hai" kahani ki sajaavat nahi hai. Ye legal hisson ka set badal deta hai. Jab bhi statement me ring, circle ya cyclic likha ho, poochho: mere loop ne kaun se hisse chhod diye?

#### Galat mod 4: jawab ko 0 se shuru karna

Maano poora tareeka sahi hai, par code `best = 0` se shuru hota hai, kyunki zyadatar "maximum sum" solutions aisa karte hain. Doosre sample par sach jawab -1 hai. Humne jo bhi gain nikala wo negative hai, to koi 0 se bada nahi hota. Program 0 print karta hai.

**Par ye galat jawab deta hai!** 0 stops ka hissa allowed nahi hai, aur yahan 0 usi khaali hisse ki kamaai hai.

**Seekh:** statement ke shabd "kam se kam 1" jawab ki pehli value tay karte hain. Minus infinity se shuru karo, ya pehle asli total se. Aur hamesha un numbers se test karo jo sab negative hon.

> **Note:** Upar ke chaaron ideas asli output ke saath, asli jawab ke bagal me dikhaye gaye hain. Jab interview me tumhe koi naya idea mile, to aisa hi karo: sabse chhota example lo jisme wo ek khaasiyat ho jo tumhara idea bhoolta hai (ring, limit, ek negative number), idea ko haath se chalao, aur tulna karo. Isme ek minute lagta hai, aur galat idea interviewer se pehle pakad leta hai.

### Better

Hum brute force ko pehle hi haraa sakte hain. Idea "har ant `j` ke liye, sabse achhi shuruaat me `[j - k, j - 1]` ke `s` me sabse chhota `P[s]` hota hai" ko bas ek **aisi structure chahiye jo badalte set ka minimum de**. Standard structure **min-heap** hai.

Plan ye hai:

1. Ring ko double karke `m = n + k - 1` numbers banao aur `P[0..m]` banao.
2. Har ant `j` ke liye 1 se `m` tak: nayi shuruaat `(P[j - 1], j - 1)` ko min-heap me push karo.
3. Jab tak heap ke top ki shuruaat `j - k` se purani ho, use pop karo. Wo purani shuruaat bahut door hai.
4. Ab top sabse chhota allowed `P[s]` hai. `j` par khatam hone wala sabse achha hissa `P[j] - top` kamata hai.
5. In sab me sabse bada rakho.

Step 3 ko **lazy deletion** kehte hain. Heap beech se kuch hata nahi sakta, to hum purani cheezein andar chhod dete hain aur unhe tab phenkte hain jab wo top par pahunchein. Ye theek hai, kyunki purani cheez jo top par nahi hai minimum ko nuksaan nahi pahunchaa sakti.

Chalo check karte hain ki ye chalta hai. Hum ise apne chune example par chalaenge. Prefix sums `P = 0 4 -2 3 1 -2 4 3 7 1` hain. `j = 9` par heap me shuruaaten `0..8` hain, aur top wo sabse chhota `P` hai jisme `s ≥ 6`: wo `P[6] = 4`, `P[7] = 3`, `P[8] = 7` hain, to sabse chhota `P[7] = 3` hai. Gain `P[9] - 3 = 1 - 3 = -2` hai. Ye us deque run se milta hai jo hum ek minute me dekhenge.

Har shuruaat ek baar push hoti hai aur zyada se zyada ek baar pop hoti hai, aur har heap operation `O(log m)` ka hai. To samay `O(n log n)` hai, aur space `O(n)`. `n = 10^5` ke liye ye lagbhag `1.7 · 10^6` steps hain, aur ye pass ho jaata hai. Agar interview me dus minute me kuch likhne ko kaha jaaye, to ye ek achha, surakshit jawab hai.

Par heap zaroorat se zyada kaam karta hai. Wo window ki saari shuruaaton ka **poora kram** rakhta hai, aur hume sirf minimum chahiye. Kya koi sasti structure hai?

### Optimal

Heap ko phir se dekho. Ek shuruaat `t` hai aur ek nayi shuruaat `u` hai (to `t < u`) jisme `P[t] >= P[u]`. In me se kaun kabhi sabse achhi hogi?

- Nayi shuruaat `u` ka prefix sum bada nahi hai. To har us ant ke liye jahan dono allowed hain, `u` `t` se kam se kam utna bada hissa deti hai.
- Aur nayi shuruaat window me zyada der rehti hai. To aisa koi ant nahi jahan `t` allowed ho aur `u` na ho.

To `t` kisi bhi ant ke liye, abhi ya baad me, `u` se **kabhi** behtar nahi hai. Hum `t` ko turant phenk sakte hain. Agar hum hamesha aisa karein, to jo shuruaaten hum rakhte hain wo "purani pehle, aur unka `P` sakhti se badhta hua" kram me hongi. Sabse chhota `P` tab **aage** hota hai. Aur jab window khisakti hai, to purani shuruaaten aage se nikalti hain.

Ye ek **monotonic deque** hai. Ye ek queue hai jisme hum peeche se jodte hain, nayi cheez behtar ho to peeche se pop karte hain, aur koi cheez bahut purani ho jaaye to aage se hata dete hain.

#### Deque

Deque **shuruaat ke positions** `s` rakhta hai. Sabse purani shuruaat aage hai, aur sabse nayi peeche. Unke prefix sums aage se peeche badhte hain. Har ant `j` ke liye hum teen kaam karte hain:

1. **Ek nayi shuruaat mumkin ho jaati hai:** `s = j - 1`. Use peeche jodne se pehle, peeche ki har wo entry pop karo jisme `P[back] >= P[j - 1]`. Wo shuruaaten purani **aur** chhoti nahi hain, to `j - 1` har aane wale ant ke liye kam se kam utni achhi hai.
2. **Ek purani shuruaat bahut door ho jaati hai:** jab tak front `j - k` se purana ho, use hata do. Us se `j - 1` tak ka hissa `k` se zyada stops ka hota.
3. **Yahan khatam hone wala sabse achha hissa** `P[j] - P[front]` kamata hai. Ise ab tak ke best se milao.

```python
for j in range(1, m + 1):
    while window and pre[window[-1]] >= pre[j - 1]:
        window.pop()
    window.append(j - 1)
    while window[0] < j - k:
        window.popleft()
    gain = pre[j] - pre[window[0]]
    if best is None or gain > best:
        best = gain
```

Do chhoti baatein zaroori hain. Nayi shuruaat `j - 1` front padhne se **pehle** push hoti hai. To theek ek stop ka hissa (`j - 1` se `j - 1` tak) hamesha allowed hai, aur window padhte waqt kabhi khaali nahi hoti. Aur `best` "abhi kuch nahi" se shuru hota hai, kabhi 0 se nahi.

#### Hamare chune example par haath se chalao

Ab hum apna chuna example chalate hain, `n = 7`, `k = 3`, `a = 4 -6 5 -2 -3 6 -1`. Yahan `m = 7 + 3 - 1 = 9`, to lambi line `4 -6 5 -2 -3 6 -1 4 -6` hai, aur prefix sums ye hain:

```text
index:  0   1   2   3   4   5   6   7   8   9
P:      0   4  -2   3   1  -2   4   3   7   1
```

Hum deque ko aage se peeche, shuruaat ke positions ki tarah likhte hain.

```text
j = 1: push 0                           deque [0]        gain P1 - P0 = 4 - 0 = 4       best 4
j = 2: push 1 (P=4)                     deque [0, 1]     gain P2 - P0 = -2 - 0 = -2     best 4
j = 3: push 2 (P=-2): pop 1, pop 0      deque [2]        gain P3 - P2 = 3 + 2 = 5       best 5
j = 4: push 3 (P=3)                     deque [2, 3]     gain P4 - P2 = 1 + 2 = 3       best 5
j = 5: push 4 (P=1): pop 3              deque [2, 4]     gain P5 - P2 = -2 + 2 = 0      best 5
j = 6: push 5 (P=-2): pop 4, pop 2      deque [5]        gain P6 - P5 = 4 + 2 = 6       best 6
j = 7: push 6 (P=4)                     deque [5, 6]     gain P7 - P5 = 3 + 2 = 5       best 6
j = 8: push 7 (P=3): pop 6              deque [5, 7]     gain P8 - P5 = 7 + 2 = 9       best 9
j = 9: push 8 (P=7), front 5 < 9 - 3    deque [7, 8]     gain P9 - P7 = 1 - 3 = -2      best 9
```

Jawab 9 hai, brute force jaisa hi. Ye `j = 8` par aaya, shuruaat 5 ke saath: lambi line ke positions 5, 6 aur 7, jo stop 6, stop 7 aur stop 1 hain. Yaani `6 - 1 + 4 = 9`. Hamari teeno observations is ek table me dikhti hain:

- `j = 3`, `j = 5`, `j = 6` aur `j = 8` par **back pops** hote hain, aur har baar purani shuruaat ka prefix sum bada ya barabar tha, to wo kabhi jeet nahi sakti thi.
- `j = 6` par shuruaat 2 aur shuruaat 5 dono ka `P = -2` hai. Humne shuruaat 2 ko `>=` ki wajah se pop kiya. Nayi wali utni hi achhi hai aur der tak rehti hai.
- `j = 9` par **front drop** hota hai: shuruaat 5 bahut purani hai, kyunki shuruaat 5 se ant 9 tak 4 stops hote, aur `k = 3`. Is drop ke bina `j = 9` par gain `1 - (-2) = 3` hota, jo 4-stop ke hisse `6 -1 4 -6` se aata. Yahan hum phir bhi 9 print karte, par doosre inputs par ye chhoota hua drop galat jawab deta hai.

#### Front drop ke saath haath se chalao

Upar ke trace me sirf ek front drop hai. Chalo ek aisa case dekhte hain jahan sirf drop hi kaam karta hai. Maano `a = 1 1 1 1`, `k = 2`. Tab `m = 5`, line `1 1 1 1 1` hai, aur `P = 0 1 2 3 4 5`.

```text
j = 1: deque [0]                    gain 1 - 0 = 1   best 1
j = 2: deque [0, 1]                 gain 2 - 0 = 2   best 2
j = 3: push 2, drop 0 (0 < 3 - 2)   deque [1, 2]     gain 3 - 1 = 2   best 2
j = 4: push 3, drop 1               deque [2, 3]     gain 4 - 2 = 2   best 2
j = 5: push 4, drop 2               deque [3, 4]     gain 5 - 3 = 2   best 2
```

Prefix sums sirf badhte hain, to peeche se kuch pop nahi hota. Akeli window limit har hisse ko 2 stops par rakhti hai. Drop ke bina jawab 5 tak badh jaata. Agar drop ko "front `j - k - 1` se purana" likha jaaye to jawab 3 aata hai, aur agar "front `j - k` se purana ya barabar" likha jaaye to jawab 1 aata hai. Wo 3 aur 1 print karte hain.

#### Doosre sample par haath se chalao

`a = -3 -1 -4 -2`, `k = 2`. Line `-3 -1 -4 -2 -3` hai, aur `P = 0 -3 -4 -8 -10 -13`.

```text
j = 1: push 0                           deque [0]    gain -3 - 0 = -3        best -3
j = 2: push 1 (P=-3): pop 0             deque [1]    gain -4 + 3 = -1        best -1
j = 3: push 2 (P=-4): pop 1             deque [2]    gain -8 + 4 = -4        best -1
j = 4: push 3 (P=-8): pop 2             deque [3]    gain -10 + 8 = -2       best -1
j = 5: push 4 (P=-10): pop 3            deque [4]    gain -13 + 10 = -3      best -1
```

Prefix sums sirf girte hain, to har nayi shuruaat apne se pehli ko pop kar deti hai, aur deque me hamesha ek shuruaat hoti hai: sabse nayi. Har gain ek stop ka hai. Sabse achha -1 hai. Ye kahani se milta hai: jab har stop nuksaan de, to jitne kam stops par kaam ho sake utna karo. `best` "abhi kuch nahi" se shuru hua, to pehla gain, -3, best ban gaya, aur baad ke -1 ne use haraa diya.

#### Wrap ke saath chhoti ring par haath se chalao

Maano `n = 5`, `k = 2`, `a = 5 -1 -1 -1 5`. Sabse achha hissa stop 5 aur phir stop 1 hai: 5 + 5 = 10, aur wo wrap karta hai. Line me `m = 5 + 2 - 1 = 6` numbers hain, `5 -1 -1 -1 5 5`, aur prefix sums `0 5 4 3 2 7 12` hain.

```text
j = 1: push 0                           deque [0]       gain 5 - 0 = 5      best 5
j = 2: push 1 (P=5)                     deque [0, 1]    gain 4 - 0 = 4      best 5
j = 3: push 2 (P=4): pop 1; drop 0      deque [2]       gain 3 - 4 = -1     best 5
j = 4: push 3 (P=3): pop 2              deque [3]       gain 2 - 3 = -1     best 5
j = 5: push 4 (P=2): pop 3              deque [4]       gain 7 - 2 = 5      best 5
j = 6: push 5 (P=7)                     deque [4, 5]    gain 12 - 2 = 10    best 10
```

`j = 6` par allowed shuruaaten 4 aur 5 hain, aur unke prefix sums 2 aur 7 hain, to front shuruaat 4 hai. Gain `12 - 2 = 10` hai: line ke positions 4 aur 5, jo stop 5 aur stop 1 hain. Double kiye hue hisse ke bina line index 5 par ruk jaati, aur best 5 hota.

#### Barabar prefix sums

Agar do prefix sums barabar hon to? Maano `a = 0 0 0 0 0` aur `k = 3`. Saare prefix sums 0 hain. Back pop me `>=` ke saath, har nayi shuruaat pichli ko pop kar deti hai, aur deque me hamesha 1 entry rehti hai. Gain hamesha `0 - 0 = 0` hai, aur jawab 0 hai. Sakht `>` ke saath deque saari barabar shuruaaten rakhta, `k` tak, aur jawab wahi hota. To dono versions sahi hain. Hum `>=` use karte hain kyunki wo deque ko chhota rakhta hai, aur do barabar shuruaaton me nayi wali der tak rehti hai.

#### Ye `O(n + k)` kyun hai?

`m = n + k - 1` shuruaaton me se har ek deque me theek ek baar aati hai. Wo zyada se zyada ek baar nikalti hai, peeche se (pop) ya aage se (drop). Dono `while` loops ka har chakkar ek shuruaat hatata hai. To loops kul milakar zyada se zyada `m` baar chalte hain, saath me `m` pushes, aur poora pass `O(n + k)` hai, jo `O(n)` hai kyunki `k ≤ n`. Ye revision lesson ka cost check phir se hai: **`for` ke andar `while` tab linear hai jab har cheez zyada se zyada ek baar hatayi jaati hai.**

Nested loops se dhokha mat khao. Agar andar ka loop har `j` ke liye shuru se dobara shuru ho sakta, to wo `O(n · k)` hota. Yahan andar ke loops wahin se aage chalte hain jahan pichla chakkar ruka tha, aur un sab chakkaron ka kul ginti pushes ki kul ginti se bandhi hai. Isse **amortized** bound kehte hain: ek akela kadam bahut mehenga ho sakta hai (jaise hamare trace me `j = 6` ne 2 shuruaaten pop ki), par poore run ka average har kadam par `O(1)` hai.

#### Signals sunna

Samasya padhte waqt kuch phrases ek tool ki taraf ishara karte hain. Is samasya me chaar hain.

- **"Stop `n` ke baad stop `1` aata hai"**: ek ring. Array ko double karo, ya `% n` use karo.
- **"Lagaatar stops", "ek hisse ka total"**: prefix sums har hisse ko do numbers ke antar me badal dete hain.
- **Ek hisse ke liye "zyada se zyada `k`" jo ek kadam daayen khisakta hai**: ek sliding window. Hume uska minimum chahiye, aur window ek kadam se khisakti hai: ek monotonic deque.
- **"Negative ho sakta hai" aur "kam se kam ek"**: jawab ki shuruaati value maayne rakhti hai, aur "lamba behtar hai" galat hai.

Deque kyun, stack kyun nahi? Window apni **sabse purani** shuruaaten aage se khoti hai aur nayi peeche se paati hai, aur peeche bhi wo cheezein jaati hain jo ab kaam ki nahi. Stack sirf ek chhor par kaam karta hai. Aam queue peeche se pop nahi kar sakti. Deque dono karta hai.

> **Note:** Min-heap bhi pass hota, jaisa humne dekha. Deque chhota hai, linear hai, aur use tie-breaking nahi chahiye. Par interview me heap bura jawab nahi hai. Achha plan ye hai ki pehle heap bolo, kyunki use sahi karna aasaan hai, phir kaho "heap zaroorat se zyada kram rakhta hai; deque bas utna rakhta hai jitna chahiye". Isse dikhta hai ki tum dono jaante ho.

### Proof ka khaka: deque jawab kabhi kyun nahi khota

Tez solution jo prove na ho, wo ek andaza hai jo samples paas kar gaya. Chalo do kadam me tark karte hain ki tareeka sahi number print karta hai. Tark chhota hai, aur wahi tark hai jo tum interviewer ko doge.

**Claim A. Ring samasya ka jawab line samasya ke jawab ke barabar hai.** Line samasya ye hai: double list ke pehle `m = n + k - 1` numbers par, sabse bada `P[j] - P[s]` dhoondho jisme `0 ≤ s < j ≤ m` aur `j - s ≤ k`.

- Ring ka har legal hissa kisi stop `t` (zero-based, `0 ≤ t < n`) se shuru hota hai aur usme `ℓ` stops hain, `1 ≤ ℓ ≤ k`. Use line par positions `t, t + 1, ..., t + ℓ - 1` par rakho. Aakhri position zyada se zyada `n - 1 + k - 1 = m - 1` hai, to poora hissa pehle `m` numbers ke andar hai. Uska total `P[t + ℓ] - P[t]` hai, lambai `ℓ ≤ k` ke saath. To ring ka har hissa line ka ek hissa hai, usi total ke saath.
- Line ka har hissa `s` se `j - 1` tak, jisme `j - s ≤ k ≤ n`, zyada se zyada `n` stops ka hai, to ring par, stop `s mod n` se shuru karke, wo `j - s` alag stops se guzarta hai. Jo numbers wo jodta hai wo `a[s mod n], a[(s + 1) mod n], ...` hain, bilkul ring ke hisse ke stops. To uska total ring ka legal total hai.

Totals ke dono set barabar hain, to unke maximum bhi barabar hain. Yahan `k ≤ n` use hua hai: uske bina line ka hissa ek hi stop se do baar guzar sakta, aur wo ring ka legal hissa nahi hota.

**Claim B. Har ant `j` ke liye, deque ka front ek aisi shuruaat hai jiska `P[s]` `j - k ≤ s ≤ j - 1` me sabse chhota hai.** Hum ise un shuruaaton ke baare me soch kar prove karte hain jo deque me *nahi* hain.

- Ek shuruaat `s` do tareeke se jaa sakti thi. Wo **front se drop** ho sakti thi, kyunki `s < j - k`. Tab wo window me nahi hai, to mayne nahi rakhti.
- Ya wo **peeche se pop** ho sakti thi, jab ek nayi shuruaat `u` aayi jisme `P[s] >= P[u]`. Tab `s < u`, to jab tak `s` window me hai, `u` bhi window me hai (window ek range hai jo daayen khisakti hai, to wo sabse purani pehle khoti hai). Aur `P[u] <= P[s]`, to `u` `s` jitni ya usse achhi shuruaat hai. Yahi tark dohrane se, jis shuruaat ne `u` ko pop kiya, agar koi hai, wo `u` jitni achhi hai, aur aise hi aage.
- To har ant par, window ki har shuruaat `s` ke liye jo deque me **nahi** hai, deque me ek aisi shuruaat hai jo window me hai aur jiska prefix sum bada nahi hai.
- Deque apne prefix sums ko aage se peeche badhte kram me rakhta hai, kyunki har push wo sab pop karta hai jo bada ya barabar hai. To front ke paas unme sabse chhota hai.

Dono ko milakar: front ke paas window ki saari shuruaaton me sabse chhota `P` hai (jo deque me hain, aur jo behtar ke liye hata di gayi). To `P[j] - P[front]` `j` par khatam hone wale hisse ka sabse bada total hai. Tareeka in sab me sabse bada leta hai sab `j` par, aur Claim A se wahi jawab hai.

**Ek aur check: padhte waqt deque kabhi khaali nahi hota.** Hum `j - 1` ko front se drop karne se pehle push karte hain. Nayi shuruaat `j - 1` kabhi `j - k` se purani nahi hoti, kyunki `k ≥ 1`. To drop loop zyada se zyada nayi shuruaat par ruk jaata hai, aur front maujood rehta hai.

### Variants, hal ke saath

Achha interview aksar solve hone ke baad samasya ko thoda badal deta hai. Yahan ka tareeka lachila hai, to neeche ka har badlaav code ka ek chhota badlaav hai. Neeche ka har variant random chhoti rings par brute force se milta hai; khud try karo. Neeche ke numbers pehle sample, `n = 6, k = 3, a = 3 -5 2 2 -4 4`, ke hain.

#### Variant 1: sabse achha hissa kahan hai, print karo

"Ye bhi print karo ki sabse achha hissa kis stop par shuru hota hai, aur usme kitne stops hain." Jab bhi `best` sudhre, hume deque ka front aur `j` pata hota hai. Line par shuruaat ki position front hai, to stop `front % n + 1` hai (one-based). Stops ki ginti `j - front` hai.

```python
if best is None or gain > best:
    best = gain
    best_stop = window[0] % n + 1
    best_len = j - window[0]
```

Pehle sample par ye stop 6 aur lambai 2 print karta hai, total 7 ke saath. Ye hissa `4 3` hai. Agar do hisse wahi total dein, to ye code pehla wala rakhta hai jo use milta hai, yaani chhote ant `j` wala.

#### Variant 2: kam se kam `L` stops aur zyada se zyada `k`

"Hisse me kam se kam `L` stops hone chahiye, `1 ≤ L ≤ k`." Position `j` se pehle khatam hone wala hissa ab `j - k` se `j - L` tak, usse der me nahi, shuru ho sakta hai. To step `j` par jo nayi shuruaat allowed hoti hai wo `j - L` hai, `j - 1` nahi. Baaki sab wahi hai: peeche se pop, aage se drop, front padho. Aur `j` `L` se shuru hota hai, kyunki chhoti lines me koi legal hissa nahi hota.

```python
for j in range(L, m + 1):
    s = j - L
    while window and pre[window[-1]] >= pre[s]:
        window.pop()
    window.append(s)
    while window[0] < j - k:
        window.popleft()
    gain = pre[j] - pre[window[0]]
```

Pehle sample par `L = 2` ke saath jawab 7 hai (sabse achhe hisse me pehle se 2 stops the). `L = 3` ke saath, jo "theek 3 stops" ke barabar hai kyunki `k = 3`, jawab 3 hai: stop 5, stop 6, stop 1 ka hissa, yaani `-4 + 4 + 3 = 3`. Ye wahi 3 hai jo hume galat mod 1 ke fixed-window idea se mila tha, aur yahan wo sahi hai, kyunki yahan sawaal hi "theek 3" hai. `L = 1` ke saath code hamara solution hai.

#### Variant 3: sabse bura hissa

"1 se `k` stops ke hisse ka **sabse chhota** total print karo." Har sign badlo: har `a_i` ko `-a_i` se badlo, wahi code chalao, aur jawab ko ulte sign ke saath print karo. Pehle sample par sabse chhota total -5 hai, jo akela stop 2 hai. Aur negate ki hui list par code 5 deta hai, to hum -5 print karte hain. Doosra deque likhne ki zaroorat nahi.

#### Variant 4: seedhi sadak, ring nahi

"Sadak ek line hai, ring nahi: stop `n` aakhri hai." Tab double karna nahi hai. `m = n` lo aur wahi loop. Pehle sample par `k = 3` ke saath jawab 4 hai, stops 3 aur 4 ka hissa. Ye bilkul wahi hai jo "ring bhool gaye" wali galti print karti hai, to galat mod 3 is variant ka sahi jawab hai.

#### Variant 5: koi limit nahi, `k = n`

Jab `k = n` hota hai, window poori list jitni lambi hoti hai, aur pehle `n` antiyon ke liye front drop kabhi nahi hota. Wahi code `O(n)` me chalta hai. Par ek aur tareeka hai, aur ye ek aam interview sawaal hai: **ring ka sabse achha hissa ya to list ke andar ka hissa hai, ya wo hissa jo wrap karta hai.** Jo hissa wrap karta hai wo poori ring minus andar ka ek hissa (jo wo chhodta hai) hai. To:

```text
answer = max( best stretch inside (Kadane),  total - worst stretch inside )
```

Pehle sample par total `3 - 5 + 2 + 2 - 4 + 4 = 2` hai. Andar ka sabse achha 4 hai. Andar ka sabse bura hissa -5 hai (akela stop 2, ya `-5 2 2 -4` bhi). To wrap karne wala sabse achha `2 - (-5) = 7` hai, aur jawab `max(4, 7) = 7` hai. Wahi jo hamara code `k = 6` ke liye print karta hai. Ek jaal hai: agar andar ka sabse bura hissa **poori** list hai (jab har stop negative ho), to `total - worst` khaali hissa hai, jo allowed nahi hai. Us case me sirf Kadane ka jawab use karo. Ye trick achhi hai, par sirf `k = n` ke liye chalti hai; chhote `k` ke liye ye toot-ti hai (galat mod 2), aur hamara deque tareeka dono ko cover karta hai.

> **Note:** Agar tumse koi variant poochha jaaye aur trick turant na dikhe, to is solution ke teen steps par wapas jao: kya main ring ko kholkar kaat sakta hoon, kya main quantity ko prefix sums ke antar ki tarah likh sakta hoon, aur mujhe window se kya chahiye? Lagbhag har variant in teen me se sirf ek step badalta hai.

## Code likho

Agar examples aur plan ho gaye, to ye hissa aasaan hai. Sochna upar ho gaya; ab bas typing hai. Likhne se pehle, chalo sanity checks ek-ek karke dekhte hain.

- Kya prefix sums 64-bit hain, `i % n` se liye `m = n + k - 1` numbers par? Haan.
- Kya nayi shuruaat `j - 1` front padhne se pehle push hoti hai, taaki ek stop ka hissa hamesha ho? Haan.
- Kya back pop `>=` use karta hai, taaki do barabar prefix sums me nayi wali rahe? Haan. (Sakht `>` bhi sahi hai, par wo zyada rakhta hai.)
- Kya front tab tak hataya jaata hai jab tak wo `j - k` se purana ho, taaki hisse me zyada se zyada `k` stops hon? Haan. `j - k - 1` nahi, `<=` nahi.
- Kya `best` har mumkin total se neeche shuru hota hai, 0 par nahi? Haan. C++ me wo `LLONG_MIN` hai, Java me `Long.MIN_VALUE`.
- Kya har index apne array ke andar hai? Array `pre` me `m + 1` jagah hain, aur `j` `m` tak jaata hai. Deque array me zyada se zyada `m` shuruaaten hain. Haan.
- `n = k = 1` ke liye, line me ek number hai, `j = 1` wahi number deta hai, aur wo negative ho tab bhi print hota hai? Haan.
- Kya code `n` numbers padhta hai, `m` nahi? Haan. Sirf `i % n` ring ko dobara padhta hai.

[[code-tabs]]

> **Note:** Upar ke tabs wahi solution paanch languages me dikhate hain. C, Java aur JavaScript versions deque ko ek array me `head` aur `tail` ke saath rakhte hain. Har shuruaat tail par ek baar likhi jaati hai, aur head sirf aage badhta hai. Ye queue chapter ka circular buffer idea hai, bina circle ke, kyunki zyada se zyada `m` shuruaaten hi kabhi aati hain. C++ aur Python apna built-in deque use karte hain.

### C++ solution, line by line

Ye poora C++ program hai. Iske baad hum ise upar se chalenge.

```cpp
#include <bits/stdc++.h>
using namespace std;

long long bestStretch(const vector<int>& a, int k) {
    int n = a.size();
    // Walk the ring twice: index i of the long line is stop i % n. Ends up to n + k - 1 are enough.
    int m = n + k - 1;
    vector<long long> pre(m + 1, 0);  // sums reach about 2 * 10^10: 64 bits
    for (int i = 0; i < m; i++) pre[i + 1] = pre[i] + a[i % n];
    // window holds start indices; their prefix sums grow from front to back.
    deque<int> window;
    long long best = LLONG_MIN;
    for (int j = 1; j <= m; j++) {
        while (!window.empty() && pre[window.back()] >= pre[j - 1]) window.pop_back();
        window.push_back(j - 1);
        // A start older than j - k would make the stretch longer than k stops.
        while (window.front() < j - k) window.pop_front();
        long long gain = pre[j] - pre[window.front()];  // viz: try
        if (gain > best) {
            best = gain;  // viz: better
        }
    }
    return best;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, k;
    cin >> n >> k;
    vector<int> a(n);
    for (int i = 0; i < n; i++) cin >> a[i];
    cout << bestStretch(a, k) << '\n';
    return 0;
}
```

**Lines 1 aur 2.** `#include <bits/stdc++.h>` saare standard tools le aata hai, aur `using namespace std;` hume `std::vector` ki jagah `vector` likhne deta hai.

**Line 4.** Function `bestStretch` list `a` ko constant reference se leta hai (copy nahi) aur limit `k` leta hai. Ye `long long` lautata hai, kyunki jawab `10^10` tak ja sakta hai.

**Line 5.** `n` stops ki ginti hai. `a.size()` ek unsigned number hai, aur use `int` me rakhna theek hai kyunki `n ≤ 10^5`.

**Lines 6 aur 7.** Comment batata hai ki agli line kya karti hai. `m = n + k - 1` us lambi line ki lambai hai jo hume chahiye, jaisa humne proof me paaya. `n = 7` aur `k = 3` ke liye ye 9 hai.

**Line 8.** `pre` me `m + 1` jagah hain, shuru me sab 0. Ye `vector<long long>` hai, to har jagah 64 bits hai. Ye wahi line hai jo `int` overflow rokti hai (neeche aam galtiyon me `int` wali row dekho).

**Line 9.** Loop prefix sums banata hai. Jagah `i + 1` jagah `i` plus stop `i % n` hai. Jab `i` `n - 1` se aage jaata hai, `% n` stop 0 par wapas le jaata hai. Isi tarah double ring maujood hai: hum list ki copy kabhi nahi banate, bas use do baar padhte hain. Is loop ke baad `pre[0] = 0` hai aur `pre[j]` lambi line ke pehle `j` numbers ka sum hai.

**Lines 10 aur 11.** `window` ek `std::deque<int>` hai. Wo shuruaat ke positions rakhta hai, prefix sums nahi. Kisi shuruaat ka prefix sum hum kabhi bhi `pre[start]` se dekh sakte hain. Comment kehta hai ki prefix sums aage se peeche badhte hain.

**Line 12.** `best` sabse chhote `long long` se shuru hota hai. To koi bhi asli gain use haraata hai.

**Line 13.** Antiyon par loop, `j` 1 se `m` tak. Ant `j` ka matlab hai ki hissa jagah `j - 1` ke number ko apne aakhri stop ki tarah rakhta hai.

**Line 14.** Back pop. Jab tak deque khaali na ho aur uski aakhri shuruaat ka prefix sum nayi shuruaat `j - 1` ke prefix sum se `>=` ho, aakhri shuruaat hata do. Check `!window.empty()` **pehle** aata hai, to hum khaali deque ka `back()` kabhi nahi padhte.

**Line 15.** Nayi shuruaat `j - 1` ko peeche push karo. Ab deque aage se peeche badhte kram me hai, aur kabhi khaali nahi.

**Lines 16 aur 17.** Front drop. Jab tak front shuruaat `j - k` se purani ho, use hata do. Nayi shuruaat deque me hai, to ye loop use khaali nahi kar sakta, aur yahan khaali ka check nahi hai.

**Line 18.** Gain: ant ka prefix sum minus front shuruaat ka prefix sum. Ye `j` par khatam hone wale hisse ka sabse bada total hai.

**Lines 19 se 21.** Agar gain `best` ko haraaye, to `best` update karo. Comments `viz: try` aur `viz: better` un lines ko mark karte hain jinhe dry-run ki tasveer follow karti hai.

**Line 23.** `best` lautao.

**Lines 26 se 35.** `main` `cin` ka `scanf` ke saath sync band karta hai aur `cin` ko `cout` se alag karta hai (tez input), `n` aur `k` padhta hai, `n` numbers `a` me padhta hai, aur jawab naye line ke saath print karta hai. `n` numbers padhna `O(n)` hai, aur `n = 10^5` par tez input maayne rakhta hai.

Ab Java program.

### Java solution, line by line

```java
import java.io.*;
import java.util.*;

public class Main {
    static long bestStretch(int[] a, int k) {
        int n = a.length;
        // Walk the ring twice: index i of the long line is stop i % n. Ends up to n + k - 1 are enough.
        int m = n + k - 1;
        long[] pre = new long[m + 1];  // sums reach about 2 * 10^10: 64 bits
        for (int i = 0; i < m; i++) pre[i + 1] = pre[i] + a[i % n];
        // The deque is an int array with a head and a tail: start indices, prefix sums growing.
        int[] window = new int[m + 1];
        int head = 0, tail = 0;
        long best = Long.MIN_VALUE;
        for (int j = 1; j <= m; j++) {
            while (tail > head && pre[window[tail - 1]] >= pre[j - 1]) tail--;
            window[tail++] = j - 1;
            // A start older than j - k would make the stretch longer than k stops.
            while (window[head] < j - k) head++;
            long gain = pre[j] - pre[window[head]];  // viz: try
            if (gain > best) {
                best = gain;  // viz: better
            }
        }
        return best;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt(), k = in.nextInt();
        int[] a = new int[n];
        for (int i = 0; i < n; i++) a[i] = in.nextInt();
        System.out.println(bestStretch(a, k));
    }
}

// Reads numbers fast. You only call in.nextInt() / in.nextLong().
class In {
    private final BufferedReader br = new BufferedReader(new InputStreamReader(System.in));
    private StringTokenizer st;

    String next() throws IOException {
        while (st == null || !st.hasMoreTokens()) st = new StringTokenizer(br.readLine());
        return st.nextToken();
    }

    int nextInt() throws IOException { return Integer.parseInt(next()); }

    long nextLong() throws IOException { return Long.parseLong(next()); }
}
```

Java me aisa built-in deque nahi jo array se tez ho, aur hume pata hai ki har shuruaat ek baar aati hai. To hum ek `int` array ko deque ki tarah use karte hain, do numbers `head` aur `tail` ke saath.

**Line 4.** Class ka naam `Main` hona chahiye.

**Line 5.** `bestStretch` ek `int[]` aur limit `k` leta hai, aur ek `long` lautata hai. Java ka `long` 64 bits ka hai, to wo `10^10` rakhta hai.

**Lines 6 se 10.** `n` lambai hai, aur `m = n + k - 1`. `pre` `m + 1` jagah ka ek `long[]` hai. Loop prefix sums banata hai. Sum `pre[i] + a[i % n]` ek `long` plus ek `int` hai, to Java use `long` bana deta hai, aur kuch overflow nahi hota. Agar `pre` `int[]` hota, to ye line bug hoti.

**Lines 11 se 13.** `window` `m + 1` jagah ka ek `int[]` hai. `head` front ka index hai, aur `tail` back ke theek baad ka index hai, to deque jagah `head` se `tail - 1` tak hai. Shuru me dono 0 hain, to wo khaali hai.

**Line 14.** `best` `Long.MIN_VALUE` se shuru hota hai.

**Line 15.** Antiyon par loop, C++ jaisa.

**Line 16.** Back pop. Ye C++ jaisa hai, do badlaav ke saath: "khaali nahi" ka check `tail > head` hai, aur "aakhri hatao" `tail--` hai. Hum array se kuch erase nahi karte; `tail` ko peeche karna kaafi hai, kyunki agla push us jagah ko overwrite kar dega.

**Line 17.** Push: `j - 1` ko jagah `tail` par likho, phir `tail` ko aage badhao. Deque me kul milakar zyada se zyada `m` pushes hote hain, to `tail` kabhi `m` se aage nahi jaata, aur `m + 1` jagah kaafi hain.

**Line 19.** Front drop (line 18 uska comment hai): jab tak `head` par shuruaat `j - k` se purani ho, `head` ko aage badhao. Phir kuch erase nahi hota. `head` kabhi `tail - 1` ko paar nahi karta, kyunki sabse nayi shuruaat bahut purani nahi hai.

**Line 20.** Gain, C++ jaisa.

**Lines 21 se 23.** `best` update karo.

**Line 25.** Use lautao.

**Lines 28 se 34.** `main` hamari chhoti `In` class use karta hai, jo `BufferedReader` aur `StringTokenizer` se numbers tez padhti hai. `10^5` numbers ke liye `Scanner` kabhi use mat karo, kyunki wo slow hai. Wo `n` aur `k` padhta hai, array bharta hai, aur jawab print karta hai.

> **Note:** Submit karne se pehle ek chhota check: program ko do samples par aur `1 1 / -7` par chalao. Use 7, -1 aur -7 print karna chahiye. Agar aakhri 0 print kare, to tumhara `best` 0 se shuru hota hai. Agar pehla 4 print kare, to tum ring bhool gaye. Ye teen runs ek minute lete hain aur zyadatar galtiyan pakad lete hain.

## Jaancho aur seekho

Chalo pehle sample par code ko chalte dekhte hain, `n = 6, k = 3, a = 3 -5 2 2 -4 4`. Double line ke har ant ke liye deque sabse achhi shuruaat deta hai. Hum gain dekhte hain, aur har wo baar jab wo ab tak ke best ko haraata hai: pehle 3, phir 4, phir 7. Slider se ek-ek kadam chalo, aur har step par deque dekho.

[[visual:chai-dry-run]]

Tasveer me ye dekho.

- `j = 1` par gain 3 hai: akela stop 1. Ye pehla asli total hai, to `best` 3 ban jaata hai.
- `j = 3` par deque me sirf shuruaat 2 hai. Wahan prefix sum `-2` hai, ab tak ka sabse chhota, to usne shuruaat 0 aur 1 ko peeche se bahar kar diya.
- `j = 4` par gain 4 hai (stops 3 aur 4). Ye list ke andar sabse achha hissa hai, jo wo solution print karta jisme wrap nahi hai.
- `j = 7` par gain 7 hai. Ant lambi line ki position 6 hai, jo phir stop 1 hai, to hissa stop 6 aur stop 1 hai. **Yahi ek jagah hai jahan ring maayne rakhti hai.** Ye wo step hai jahan double kiye bina program kabhi nahi pahunchta.

### Time complexity kya hai?

Prefix sums banane me `m = n + k - 1` kadam lagte hain. Deque pass me zyada se zyada `m` pushes, milakar zyada se zyada `m` pops aur drops, aur `m` gains lagte hain. To samay `O(n + k)` hai, jo `O(n)` hai kyunki `k ≤ n`. Brute force `O(n · k)` hai, aur heap tareeka `O(n log n)`.

Chalo sabse bade input, `n = k = 10^5`, ke liye numbers saath rakhte hain:

| Tareeka | Samay | Steps | Verdict |
|---|---|---|---|
| Brute force, har shuruaat aur lambai | `O(n · k)` | lagbhag `10^10` | bahut slow |
| Prefix sums aur min-heap | `O(n log n)` | lagbhag `3.4 · 10^6` | pass hota hai |
| Prefix sums aur monotonic deque | `O(n + k)` | lagbhag `6 · 10^5` | gunjaish ke saath pass |

Heap ki ginti, `3.4 · 10^6`, `2 · 10^5` operations guna lagbhag 17 levels hai.

### Space complexity kya hai?

`O(n + k)`. Prefix sums me `m + 1` jagah hain, aur deque me zyada se zyada `m` shuruaaten. Hum deque bacha sakte the agar sirf wo numbers rakhte jo zinda hain (zyada se zyada `k`), aur prefix array bacha sakte the agar har sum chalte-chalte banate. Par `10^5` numbers, 8 bytes ke, 2 MB se kam hain, to zaroorat nahi.

### Dilchasp observations

- **Ring ki cost ek copy hai, aur kuch nahi.** Double karna ring ko line bana deta hai, aur limit `k ≤ n` pakka karti hai ki hissa khud se kabhi na mile. Hum kamaai ka doosra array kabhi nahi rakhte, sirf prefix sums.
- **List ghumane se jawab nahi badalta.** Ye ek sasta self-test hai. Ek random chhoti ring ghumao aur check karo ki tumhara program wahi number print karta hai. Agar nahi, to tumhare ring sambhalne me bug hai.
- **Yahan deque minimum rakhta hai, to uske prefix sums aage se peeche badhte hain.** Window maximum ke liye wo girte. Code ek tulna ke alawa wahi hai. Agar tum ek likh sakte ho, to doosra bhi likh sakte ho, aur hamare chapter ki ring par sabse tez diya wali samasya isi window ka maximum version hai.
- **Jab prefix sums sirf girte hain, deque ek shuruaat rakhta hai, aur har hissa ek stop ka hai.** Jab wo sirf badhte hain, peeche se kuch pop nahi hota, aur sirf window ki limit kaam karti hai. Asli inputs beech me hote hain, aur is scale ke dono chhor hamare tests me hain.
- **Ek samasya ka galat solution padosi samasya ka sahi solution hai.** Bina wrap wala code seedhi sadak hal karta hai. `k` fixed window "theek `k` stops" hal karti hai. Kadane ka idea "kisi bhi lambai" hal karta hai. Jab koi program fail ho, poochho ki wo kaun si samasya hal karta hai, aur statement ne kya badla.

### Aam galtiyan

Ye galtiyan hain, har ek kya karti hai, aur ek verdict ke saath.

| Galti | Kya hota hai | Verdict |
|---|---|---|
| Array double kiya par ant `n` par roka | Wrap karne wala hissa kabhi nahi dikhta. Sample 1 par 7 nahi, 4 print hota hai. | Wrong answer |
| `best` ko 0 se shuru karna | Nuksaan wali ring 0 print karti hai. Sample 2 par -1 nahi, 0 print hota hai. | Wrong answer |
| `int` prefix sums | Sums wrap ho jaate hain. `n = 25000`, `k = 25000` aur har stop `100000` ke liye jawab 2500000000 hai, aur `int` sums wala Java program 2147400000 print karta hai. | Wrong answer |
| Front `j - k - 1` par hataya | `k + 1` stops ka hissa. `1 1 1 1` par `k = 2` ke saath 2 nahi, 3 print hota hai. | Wrong answer |
| Front `<= j - k` par hataya | `k - 1` stops ka hissa. `1 1 1 1` par `k = 2` ke saath 2 nahi, 1 print hota hai. | Wrong answer |
| Theek `k` stops ki fixed window | Sample 1 par 7 nahi, 3 print hota hai. | Wrong answer |
| Bina limit ka Kadane | `1 1 1 1` par `k = 2` ke saath 2 nahi, 4 print hota hai. | Wrong answer |
| Nayi shuruaat push karne se pehle front padhna | Pehle step par deque khaali ho sakta hai. | Crash ya garbage |
| `!empty()` se pehle `back()` check karna | Khaali deque padhta hai. | Undefined behaviour |
| Back pop me `>=` ki jagah `>` | Deque barabar shuruaaten rakhta hai. Jawab wahi rehta hai. | Phir bhi sahi |
| `n + k - 1` se lambi line | Extra ant legal ring hisse hain. | Phir bhi sahi, thoda slow |
| Har shuruaat try karna | Brute force: `n = 10^5`, `k = 5 · 10^4` par lagbhag `5 · 10^9` steps. | Bahut slow |

> **Note:** "Phir bhi sahi" wali rows dekho. Jo badlaav jawab nahi todta, wo bhi jaanne layak hai. Wo batata hai ki code ka kaun sa hissa niyam hai (`>=` ek chunav hai, `j - k` ek niyam hai) aur kaun sa khula chunav. Interview me tum keh sakte ho: "Main `>=` use karta hoon, par `>` bhi sahi hai; maine use deque chhota rakhne ke liye chuna."

### Hamare tests kaunse edge cases check karte hain

- Ek stop, kamaata ya ganwaata (`n = k = 1`).
- `k = 1`, jahan jawab sabse achha akela stop hai, aur `k = n`, jahan poori ring allowed hai.
- Saare stops negative, to jawab sabse kam bura hai, aur saare stops barabar.
- Sabse achha hissa jo aakhri stop se pehle stop tak wrap karta hai, aur wo wrap jo beech ke bure stop ko chhodne ke liye zaroori hai.
- Ek case jahan `k + 1` stops behtar hote, to ek zyada chaudi window fail hoti hai.
- Badalte signs wali ring, jahan sabse achha hissa ek stop hai.
- `10^5` stops ki rings jinke totals `10^10` ke paas hain, jo `int` ko todte hain.
- Bada `k` bade `n` ke saath, jahan har shuruaat try karna time se bahar ho jaata hai.

### Related problems

In me se har ek is samasya ke teen tools me se ek use karta hai, to inhe hal karne se idea majboot hota hai.

- **Khoya k din ke andar khareedo aur becho** (`mithai-buy-sell-within-k`): seedhi line wala cousin. Har bechne ke din ke liye, `k` dino ki window me sabse sasta khareedne ka din usi deque se, usi drop niyam se milta hai. Ye is samasya ka wo roop hai jisme na ring hai na prefix sums, to ise pehle try karna sabse achha hai.
- **Har arc me sabse chamakdaar diya** (`rangoli-diya-ring-brightest`): ring ko do baar chalte hain, virtual indices ke saath, aur window maximum rakhte hain. Ye prefix sums ke bina "ring ko double karo" aur "deque" ideas hain.
- **Udhaar diary ke strike-offs** (`udhaar-diary-strike-off`): prefix sums aur ek stack, is idea ke saath ki dohraaya hua running sum zero-sum run batata hai. Ye prefix sums ka doosra pehlu dikhata hai: barabar values, chhoti values nahi.
- **Blackboard par brackets dobara banao** (`blackboard-bracket-redraw`): stack ek counter ki tarah, aur ye idea ki har cheez ek baar push aur ek baar pop hoti hai. Ye wahi amortized tark sikhata hai jo humne `O(n + k)` ke liye use kiya.

### Interview follow-ups

- "Ye bhi print karo ki sabse achha hissa kahan shuru hota hai aur kitna lamba hai." Jab bhi `best` sudhre, deque ke front se shuruaat rakh lo; lambai `j - front` hai. (Variant 1.)
- "Kam se kam `L` stops aur zyada se zyada `k`." Step `j` par jodne wali nayi shuruaat `j - L` hai, `j - 1` nahi. (Variant 2.)
- "Sabse bura hissa print karo." Numbers negate karo. (Variant 3.)
- "Lambai ki koi limit nahi, par ring abhi bhi hai." Tab `k = n`, aur wahi code chalta hai. Kadane trick (total minus andar ka sabse bura hissa) bhi chalti hai, agar tum poore negative case ko sambhalo. (Variant 5.)
- "Agar ring nahi hai to?" `m = n` lo. (Variant 4.)
- "Ise kaise test karoge?" Brute force likho, 1 se 8 stops ki hazaaron random rings banao jinke numbers -6 se 6 tak hon, aur tulna karo. Ring ko ghuma kar bhi check karo ki jawab wahi rehta hai. `k = 1` aur `k = n` bhi test karo.
- "Har stop zyada se zyada ek baar, par Raju do alag hisse kar sakta hai." Iske liye window idea ke upar line par ek chhoti DP chahiye. Ye achhi agli exercise hai.
- "Raju ab stop 1 se ek se zyada baar guzar sakta hai (`k > n` allowed)." Poore chakkar ring ka total `T` jodte hain. Agar `T ≤ 0`, chakkar kabhi madad nahi karte, to wahi code `min(k, n)` ke saath chalao. Agar `T > 0`, to `q = (k - 1) div n` aur `k' = k - q · n` lo. Jawab `q · T + best(k')` aur `(q - 1) · T + best(n)` me se bada hai (doosra sirf `q ≥ 1` par), jahan `best(x)` hamara jawab hai limit `x` ke saath.
- "Kamaai har shaam badalti hai, aur sawaal har shaam poochha jaata hai." Tab prefix sums bhi badalte hain. Ek segment tree, jiske har node me sum, sabse achha prefix, sabse achha suffix aur sabse achha andar ka hissa ho (aur wrap wale case ke liye minimum ke wahi chaar), har badlaav `O(log n)` me sambhalta hai, limit `k` ke bina wale case ke liye.

### Revision card

- **Idea:** ring ko double karo, prefix sums `P` lo, aur har ant `j` ke liye sabse achha hissa `P[j]` minus `j - k ≤ s ≤ j - 1` me sabse chhota `P[s]` hai. Ek monotonic deque wo sabse chhota value rakhta hai.
- **Cost:** `O(n + k)` samay, `O(n + k)` space, har shuruaat ek baar push aur ek baar hatayi gayi.
- **Traps:** wrap bhoolna, jawab ko 0 se shuru karna, `int` sums, `k + 1` ki window, aur har shuruaat try karna.

**Reflection: is samasya ne revision ke teen tools jode. Double karne ne ring ko kaat kar khola, prefix sums ne har hisse ko ek antar banaya, aur monotonic deque ne shuruaaton ki sliding window ka sabse chhota prefix sum rakha, to har ant ka jawab amortized `O(1)` samay me mila.**
