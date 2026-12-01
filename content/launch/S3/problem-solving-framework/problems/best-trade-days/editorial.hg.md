## Samasya

**`n` dinon me har din 1 sack ki keemat di hai. 1 din khareedo aur kisi baad ke din becho, sabse zyaada munaafe ke liye. Munaafa, khareed ka din aur bech ka din print karo; tie me sabse pehla khareed ka din lo, phir sabse pehla bech ka din. Agar koi trade munaafa nahi deta, to `0 0 0` print karo.**

```
Input:
6
7 3 5 3 9 2

Output:
6 2 5
```

3 par khareed kar 9 par bechne se 6 milta hai. Din 2 aur din 4 dono ki keemat 3 hai, to 2 trades 6 dete hain: (2, 5) aur (4, 5). Pehla khareed ka din jeet-ta hai.

## Samasya samjho

Hum Polya ke 4 steps follow karte hain: **samjho**, **plan**, **chalao**, **peeche mud kar dekho**. Step 1 hai samajhna. Ye problem jaani-pehchaani lagti hai, aur yahi khatra hai: jaani-pehchaani problems bahut jaldi padhi jaati hain.

Apne shabdon me: Imran Indore ki mandi me moong dal ka vyapaar karta hai. Use lagaataar `n` dinon tak 1 sack ki keemat pata hai. Wo zyaada se zyaada 1 trade kar sakta hai: kisi din `b` par 1 sack khareedo, use kisi baad ke din `s > b` par becho. Munaafa `price[s] - price[b]` hai. Hum sabse achcha munaafa aur trade ke din print karte hain.

Statement ko tod kar dekho:

- **Khareed ke baad bech.** `s > b`, strictly. Jis din khareedo us din nahi bech sakte, aur pehle to kabhi nahi.
- **Trade na karna allowed hai.** Agar har mumkin trade me nuksaan ho ya 0 mile, to Imran trade nahi karta, aur hum `0 0 0` print karte hain.
- **Ek tie rule.** Kai trades ek jaisa sabse achcha munaafa de sakte hain. Tab hum wo print karte hain jiska khareed ka din sabse pehla ho, aur unme se sabse pehla bech ka din.
- **3 numbers bahar.** Munaafa, phir khareed ka din, phir bech ka din, din 1 se gine hue.

Ab limits. Yahin step 1 batata hai ki kis tarah ka hal chal sakta hai.

- `n` 80000 tak hai. Jodiyon `(b, s)` ki ginti `n · (n - 1) / 2` hai, sabse bade test par lagbhag 3.2·10^9. Har jodi check karna bahut slow hai.
- Har keemat 1 se 10^9 tak hai. Munaafa 10^9 se neeche hai, to 32-bit `int` me aata hai. Is problem me overflow ka jaal nahi; iske jaal rules me hain.

Output ke sawaal:

- Agar `n = 1` ho to? Koi baad ka din nahi, to koi trade nahi: `0 0 0`.
- Agar sabse achcha munaafa 0 ho, jaise keemat `4 4`? 0 munaafe wala trade "munaafa dene wala trade" nahi hai, to jawab `0 0 0` hai, `0 1 2` nahi.

> **Note:** Jab problem jaani-pehchaani lage, to uske output rules do baar padho. Is problem ka classic version sirf munaafa print karta hai. Yahan humein din bhi print karne hain, tie rule ke saath, aur isse badalta hai ki kaunse comparisons sahi hain.

Hal pata nahi, par dhaancha pata hai:

```
read the prices -> find the best (buy, sell) pair by the rules -> print profit, buy, sell
```

## Hal tak pahuncho

Step 2 hai plan: chhote examples haath se, edge cases, ek brute force, aur phir observation.

**Example 1:** `7 3 5 3 9 2` → `6 2 5`.

**Kyun ye example?** Ye pehla sample hai, aur isme tie hai. Chalo har bech ke din ke liye sabse achcha trade likhte hain:

```
sell day 2 (price 3): best buy day 1 (7), profit -4
sell day 3 (price 5): best buy day 2 (3), profit 2
sell day 4 (price 3): best buy day 2 (3), profit 0
sell day 5 (price 9): best buy day 2 (3), profit 6
sell day 6 (price 2): best buy day 2 (3), profit -1
```

Sabse achcha munaafa 6 hai, din 5 par bech kar. Din 4 ki keemat bhi 3 hai, to `(4, 5)` bhi 6 deta hai, par din 2 pehle aata hai. Jawab `6 2 5` hai. Dhyaan do ki sabse sasti keemat, din 6 par 2, bekaar hai: uske baad kuch nahi aata.

**Example 2:** `9 7 4 4 1` → `0 0 0`.

**Kyun ye example?** Keemat kabhi upar nahi jaati. Har trade me nuksaan hai ya 0 milta hai (`4` phir `4`). To Imran trade nahi karta. Jo program bas "sabse oonchi minus sabse neechi" leta hai, wo 9 aur 1 dekh kar 8 munaafe ka daava karta hai, par 9 1 se pehle aata hai.

**Example 3:** `5 5 8 2 5` → `3 1 3`.

**Kyun ye example?** Ek saath 2 tarah ke tie. Din 1 ya din 2 par 5 me khareed kar din 3 par 8 me bechne se 3 milta hai. Din 4 par 2 me khareed kar din 5 par 5 me bechne se bhi 3 milta hai. Sabse pehla khareed ka din, din 1 hai, to jawab `(1, 3)` hai.

Example 1 me humare haathon ne kya kiya? Humne 6 dinon ki saari 15 jodiyaan nahi dekhin. Har bech ke din ke liye humne sirf poochha "aaj se pehle sabse sasti keemat kya thi?", aur iska jawab upar wali row dekh kar de sake, saare dinon ko peeche scan karke nahi. Haath ki yahi aadat tez algorithm hai, bas likhe jaane ka intezaar kar rahi hai.

Step 2 ke edge cases, code se pehle likhe hue:

- `n = 1`: koi trade nahi.
- Saari keemat barabar: munaafa 0, to `0 0 0`.
- Keemat sirf girti hai: `0 0 0`.
- Sabse sasti keemat sabse achche bech ke din se pehle kai baar aati hai: unme se pehle par khareedo.
- Sabse oonchi keemat sabse neechi se pehle aati hai.
- Sabse achcha munaafa 2 alag bech ke dinon par milta hai: pehla trade rakho.

### Brute force

Har jodi aazmao. Khareed ke din `b` ko 1 se `n` tak chalao, aur har `b` ke liye bech ke din `s` ko `b + 1` se `n` tak. Jodi tabhi rakho jab uska munaafa ab tak ke best se **strictly** zyaada ho.

```
best = 0, buy = 0, sell = 0
for b = 1 .. n:
    for s = b + 1 .. n:
        if price[s] - price[b] > best:
            best = price[s] - price[b], buy = b, sell = s
print best, buy, sell
```

Ye tie rule kyun maanta hai? Jodiyaan `b` ke order me dekhi jaati hain, aur barabar `b` ke liye `s` ke order me. Yahi bilkul "sabse pehla khareed ka din, phir sabse pehla bech ka din" hai. Strict `>` ka matlab hai ki sabse achche munaafe wali pehli jodi rehti hai aur baad ki barabar jodiyaan nazarandaaz hoti hain. Aur kyunki `best` 0 se shuru hota hai, 0 ya usse kam munaafa kabhi record nahi hota, to "koi trade nahi" `0 0 0` hi rehta hai.

Ye sahi hai, aur `n = 80000` par lagbhag 3.2·10^9 comparisons karta hai. Checker ke liye theek, hal ke liye bahut slow.

### Optimal

Example 1 ki table phir dekho. Humne use **bech ke din se** likha, aur har bech ke din ke liye sirf 1 baat chahiye thi: usse pehle ki sabse sasti keemat. Yahi observation hai.

**Bech ka din `s` tay karo. Uske liye sabse achcha khareed ka din `s` se pehle ka sabse sasta din hai.** Is `s` ke liye koi aur khareed ka din behtar nahi kar sakta. To saari jodiyaan dekhne ki jagah hum dinon me ek baar chalte hain aur ek **running minimum** rakhte hain: ab tak ki sabse sasti keemat, aur wo kis din thi.

```
low = price[1], low_day = 1
best = 0, buy = 0, sell = 0
for day = 1 .. n:
    gain = price[day] - low
    if gain > best: best = gain, buy = low_day, sell = day
    if price[day] < low: low = price[day], low_day = day
print best, buy, sell
```

Loop ke andar order thoda maayne rakhta hai: pehle hum `low` ko "aaj se **pehle** ka sabse sasta din" ki tarah use karte hain, aur sirf tab aaj ko naya minimum banne dete hain. (Agar pehle update karte, to aaj khareed aur bech dono ka din ho sakta tha; gain 0 hota, jo kabhi `best` ko nahi harata, to phir bhi sahi rehta, par dinon ko alag rakhna zyaada saaf hai.)

Ab tie rule, jo is problem ka asli kaam hai. 2 comparisons ise tay karte hain:

1. **`price[day] < low`, strict.** Jab minimum ke barabar keemat phir aati hai, hum **pehla** din rakhte hain. To `low_day` hamesha ab tak ki sabse sasti keemat wala pehla din hai.
2. **`gain > best`, strict.** Jab baad ka bech ka din wahi munaafa de, hum pehla trade rakhte hain.

Ye 2 milkar theek "sabse pehla khareed, phir sabse pehla bech" kyun dete hain? Chalte waqt `low_day` sirf aage ke din par ja sakta hai, kabhi peeche nahi. Jawab wali jodi `(b, s)` lo: sabse achche trades me sabse pehla khareed ka din, aur uske liye sabse pehla bech ka din. Jab hum din `s` par pahunchte hain, `s` se pehle ka sabse pehla sasta din `b` hai (koi pehle ka sasta din pehle khareed ke din wala best trade deta). To din `s` par humein `buy = b` ke saath sabse achcha munaafa dikhta hai. Kya koi pehla bech ka din `s' < s` sabse achche munaafe tak pehle pahunch sakta tha? Uska khareed ka din us waqt ka `low_day` hota, jo zyaada se zyaada `b` hai. Wo `b` se chhota nahi ho sakta (wo pehle khareed ke din wala best trade hota), aur `b` nahi ho sakta (tab `s` `b` ke liye sabse pehla bech ka din na hota). To din `s` pehli baar hai jab sabse achcha munaafa dikhta hai, aur strict `>` use rakhta hai.

Example 3 par: din 1 se `low` 5 hai; din 2 ki keemat bhi 5 hai par `5 < 5` jhooth hai, to `low_day` 1 hi rehta hai. Din 3 gain 3 > 0 deta hai: `(1, 3)` record karo. Din 4 din 4 par 2 ko naya minimum banata hai. Din 5 gain 3 deta hai, `> 3` nahi: nazarandaaz. Output `3 1 3`.

> **Note:** Tie rule sajaavat nahi hai. Wo tay karta hai ki comparison `<` hai ya `<=`. Code se pehle har comparison ke liye likho ki tie kis taraf jaana chahiye.

**Galat mod 1: sabse oonchi minus sabse neechi.** Sabse tez idea hai "sabse neechi keemat par khareedo, sabse oonchi par becho". **Lekin ye galat jawab deta hai!** Example 2 par ye `8 5 1` print karta hai: din 5 par khareedo, din 1 par becho. Sabse oonchi aur sabse neechi keemat dinon ka order nazarandaaz karti hain. Example 1 par ye sabse neechi keemat, din 6 par 2, ko bhi jodi me le leta hai, jiske baad koi din hai hi nahi. Running minimum bilkul yahi theek karta hai: sirf bech ke din se **pehle** ki keematein ginti hain.

**Galat mod 2: minimum ke liye `<=`.** `price[day] <= low` ke saath barabar keemat `low_day` ko baad ke din par le jaati hai. Munaafa sahi rehta hai, par din nahi. Example 3 par wo program `3 1 3` ki jagah `3 2 3` print karta hai. Example 1 par wo `6 2 5` ki jagah `6 4 5` print karta hai.

**Galat mod 3: best ke liye `>=`.** Tab wahi munaafe wala baad ka trade pehle wale ko badal deta hai. Example 3 par wo aakhir me `(4, 5)` record karke `3 4 5` print karta.

**Galat mod 4: brute force hi rakh lo.** Ye har chhota test paas karta hai, phir 80000 dinon par time se bahar ho jaata hai.

**C++.** Keematein aur munaafe `int` me aate hain; humara reference phir bhi `long long` use karta hai, jiska koi kharcha nahi. `ios::sync_with_stdio(false)` aur `cin.tie(nullptr)` ke saath tez input.

**Java.** `StringTokenizer` ke saath `BufferedReader`; 80000 numbers ke liye kabhi `Scanner` nahi.

**Python aur JavaScript.** Saade integers aur saada `number` yahan exact hain. Saara input ek saath padho.

## Code likho

Step 3 hai plan chalana. Upar ka pseudocode hi program hai. Type karne se pehle sanity checks:

- Kya `best` 0 se shuru hota hai, taaki 0 ya usse kam munaafa kabhi trade ki tarah print na ho?
- Kya dono comparisons strict hain: `gain > best` aur `price < low`?
- Kya `gain` aaj ke minimum update karne se **pehle** wale `low` se nikaala jaata hai?
- Kya din 1 se gine jaate hain, jaisa output chahta hai?
- Kya trade na hone par `buy` aur `sell` 0 rehte hain?

Type karne ke baad ek kaam ki jaanch: apna code pseudocode ke saath line by line padho, aur zor se bolo ki har comparison tie par kya karta hai. "`gain > best`: barabar gain nazarandaaz, purana trade rehta hai. `p < low`: barabar keemat nazarandaaz, purana sasta din rehta hai." Agar tum ise 1 vaakya me nahi keh sakte, to code abhi plan se mel nahi khaata.

[[code-tabs]]

C++ aur Java codes keematon ko 1 se shuru hone wale array me padhte hain, taaki code ke din numbers output ke din numbers hon. Python code seedha `data[day]` padhta hai, kyunki pehla token `n` hai aur keematein uske baad aati hain, to keemat `day` token `day` hai. Har version 2 strict comparisons wala 1 loop hai.

## Jaancho aur seekho

Step 4 hai peeche mud kar dekhna. Pehle sample 1 par dry run.

[[visual:trade-dry-run]]

Din 1, keemat 7: pehle ki sabse sasti keemat khud 7 hai, gain 0, kuch record nahi. Din 2, keemat 3: gain -4; phir 3 minimum banta hai, din 2 par. Din 3, keemat 5: gain 2, pehla asli trade, `(2, 3)`. Din 4, keemat 3: gain 0; 3 `< 3` nahi hai, to minimum din 2 par hi rehta hai. Din 5, keemat 9: gain 6, naya best, `(2, 5)`. Din 6, keemat 2: gain -1; 2 minimum banta hai, par uske baad koi din nahi. Output `6 2 5`.

Step 2 ke edge cases, haath se:

- `1` din, keemat `5`: loop ek baar gain 0 ke saath chalta hai. Output `0 0 0`.
- `4 4`: gains 0 aur 0. Kuch bhi 0 ko nahi harata. Output `0 0 0`.
- `9 7 4 4 1`: har gain 0 ya usse kam. Output `0 0 0`.
- `1 1 5`: minimum din 1 par rehta hai (strict `<`), aur din 3 4 deta hai. Output `4 1 3`.

Dry run din 4 par tie rule ko kaam karte bhi dikhata hai: keemat 3 minimum ke barabar hai, aur strict `<` `low_day` ko 2 par chhod deta hai. Wahi ek comparison sahi jawab `6 2 5` aur galat `6 4 5` ka fark hai.

Ab brute force ke khilaaf stress test. Chhoti keematein (1 se 9 ya 1 se 5) tie ko bahut aam bana deti hain, aur hum yahi test karna chahte hain:

```
for i in $(seq 1 500); do
  echo "$i 8 ties" | python3 gen.py > t.in
  python3 brute.py < t.in > a.out
  ./ref < t.in > b.out
  cmp -s a.out b.out || { echo "differ on seed $i"; cat t.in; break; }
done
```

Saare 500 mile. `<=` wala version doosre seed par alag nikla, hamesha khareed ke din me, munaafe me kabhi nahi. Jo stress test sirf munaafa milaata, wo ise chhod deta.

> **Note:** Stress test me poora output milaao, sirf wo hissa nahi jo tumhe mushkil lagta hai. Yahan munaafa kabhi galat nahi tha; sirf din galat the.

**Time complexity:** O(n). Dinon par 1 pass.

**Space complexity:** C++ aur Java me keematon ke liye O(n) (padhte padhte kaam karke O(1) bhi mumkin hai, jaise C reference karta hai).

Dilchasp baatein:

- **Jodi ka 1 sira tay karo.** Tay bech ke din ke liye sabse achcha khareed ka din bas pehle ka sabse sasta din hai. 1 sira tay karna jodiyon ki khoj ko running minimum bana deta hai.
- **Tie `<` aur `<=` se tay hote hain.** Strict comparisons pehla rakhte hain, non-strict aakhri.
- **Running minimum sirf aage badhta hai.** Isiliye "sabse pehla khareed" aur "sabse achcha munaafa pehli baar dikhna" saath me fit hote hain.

Humne ise kaise test kiya:

- Brute force ne har chhota test check kiya, jinme se bahut tie se bhare the.
- Girti keematein `0 0 0` check karti hain.
- Pehle bahut oonchi keemat aur der se sabse neechi keemat wale tests "sabse oonchi minus sabse neechi" pakadte hain.
- 1 se 5 ki keematon aur 80000 dinon wale tests bade inputs par `<=` tie galti pakadte hain.
- 80000 dinon wale tests brute force ko rok dete hain.

Aam galtiyan:

- Dinon ka order nazarandaaz karke sabse oonchi minus sabse neechi.
- Minimum badalte waqt `<=`, ya best badalte waqt `>=`.
- 0 munaafe ke liye `0 1 2` print karna.
- `best` ko negative value se shuru karna, jo nuksaan ko "trade" bana deta hai.

Is chapter ki related problems: `fair-split-point` (chalte sum ke saath 1 pass) aur `second-best-score` (1 pass jo ab tak ki sabse achchi values rakhta hai).

Interview follow-ups:

- **Agar wo kitne bhi trades kar sake, ek waqt me zyaada se zyaada 1 sack rakh kar?** Tab 1 din se agle din tak ki har badhat jodo: `max(0, price[i+1] - price[i])` ka sum.
- **Agar use sabse buraa trade (sabse bada nuksaan) bhi print karna ho?** Wahi pass running **maximum** aur sabse chhote fark ke saath chalao.
- **Agar bechne se pehle sack kam se kam `d` din rakhna pade to?** Tab bech ke din `s` ka khareed ka din zyaada se zyaada `s - d` hona chahiye. Running minimum sirf `s - d` tak ke dinon par rakho: din `s` par pahunch kar pehle din `s - d` ko minimum me jodo, phir gain nikaalo.
- **Agar keematein 1 ke baad 1 live aayein, aur use har din ke baad ab tak ka sabse achcha trade chahiye?** Running minimum ye pehle se karta hai: har din ke baad `best`, `buy` aur `sell` ab tak dekhe dinon ka jawab hain.
- **Agar har trade par fee `f` lage to?** 1 trade ke liye bas sabse achche munaafe se `f` ghatao, aur agar result positive na ho, to trade mat karo.

**Revision card:** bech ka din tay karo; uska sabse achcha khareed ka din pehle ka sabse sasta din hai. Running minimum, update se pehle gain. Minimum ke liye strict `<` (sabse pehla khareed), best ke liye strict `>` (sabse pehla bech), `best` 0 se shuru taaki "koi trade nahi" `0 0 0` print kare. Kabhi sabse oonchi minus sabse neechi nahi.

**Order wali jodiyon ke liye baad wala sira tay karo aur pehle wala sabse achcha yaad rakho: saari jodiyon ki jagah 1 pass.**
