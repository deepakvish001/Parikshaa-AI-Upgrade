## Samasya

**Din `i` par pyaaz ki ek bori `price[i]` ki hai, aur Shinde kaka zyada se zyada `cap[i]` boriyan khareed ya bech sakte hain. Wo bina bori ke shuru karte hain aur jo nahi hai wo nahi bech sakte. Sabse bada munafa print karo.**

```text
Input          Output
1              15
5
4 2 5 3 7
1 2 2 1 3
```

Ek sabse accha plan: din 0 par 1 bori khareedo (daam 4) aur din 1 par 2 boriyan (daam 2), din 2 par 1 bori becho (daam 5), din 3 par 1 bori khareedo (daam 3), aur din 4 par 3 boriyan becho (daam 7). Paisa `-4 - 4 + 5 - 3 + 21 = 15` chalta hai. Do baatein dekho: plan din 0 par 4 me khareedta hai, jo sasta din nahi, aur din 2 par sirf 1 bori bechta hai jabki cap 2 allow karta hai. Dono tabhi samajh aate hain jab din 4 ka ooncha daam dikhe.

## Samasya samjho

Turant code par mat koodo. Trading samasyayein hume din-ba-din "sasta khareedo, mehenga becho" ki taraf kheenchti hain, aur ek bori ek baar ke saath ye lagbhag sahi hai. Yahan har din ka **cap** hai, aur sabse accha plan door bhavishya ke caps par nirbhar hai: din 2 par 2 boriyan bechna accha lagta hai jab tak pata na chale ki din 4 7 deta hai aur 3 boriyan le sakta hai. Hume aisa tareeka chahiye jo bechna faayde ka ho to beche, aur behtar din aane par phir bhi **mann badal** sake. Ye is chapter ka regret idea hai, ek mod ke saath: tickets ab akeli boriyan nahi, **boriyon ki ginti** rakhte hain.

> **Note:** Interview me har "kai dinon me khareedo aur becho" samasya ke liye, kuch bhi aur se pehle teen sawaal poochho: kya ek se zyada unit rakh sakte ho, kya jo nahi hai wo bech sakte ho, aur har din ki seema kya hai. Jawab tay karte hain ki ek-line ka greedy chahiye, chhota DP, ya undo tickets wala heap.

Chalo statement ko uske **key hisson** me todte hain:

- `n` din hain. Din `i` par daam `price[i]` hai, khareed aur bikri dono ke liye same.
- Din `i` par hili boriyan, khareedi ya bechi, **zyada se zyada `cap[i]`** hain.
- Wo **0 boriyon** se shuru karte hain, aur stock kabhi 0 se neeche nahi jaata.
- Godown muft aur aseemit hai. Aakhir me bachi boriyan **bekaar** hain, to accha plan 0 boriyon par khatam hota hai.
- Munafa = bikri ka paisa minus khareed ka paisa. Hum **sabse bada** munafa print karte hain.
- Munafa lagbhag `5·10^4 · 10^4 · 10^6 = 5·10^14` tak ja sakta hai: **64-bit**.

Koi logic likhne se pehle, chalo function ka dhaancha likh lete hain jise hum bharenge:

```python
def best_profit(price, cap):
    # price[i]: the price of one bag on day i
    # cap[i]: the most bags that can be bought or sold on day i
    # return: the largest profit, starting and ending with no useful stock
    ...
```

Body abhi nahi pata. Par ye pata hai ki ye ek season leta hai aur ek number lautata hai.

### Input ke baare me sawaal

- Kya daam dohra sakta hai? **Haan.** Same daam wale do dinon ke beech vyapaar kuch nahi kamaata, to ties maayne nahi rakhte.
- Kya `n` 1 ho sakta hai? **Haan.** Ek din ke saath khareed ke baad kuch bech nahi sakte: jawab 0.
- Kya caps kam se kam 1 hain? **Haan**, 1 se `10^4` tak.
- Daam kitne bade hain? **1 se `10^6`.**

### Niyamon ke baare me sawaal

- Kya wo ek hi din khareed aur bech sakte hain? **Haan, par bekaar hai**: dono ek hi daam par. To sirf din ka **net** badlaav maayne rakhta hai, aur wo `-cap[i]` aur `+cap[i]` ke beech hona chahiye.
- Kya wo short sell kar sakte hain (pehle becho, baad me khareedo)? **Nahi.** Stock kabhi 0 se neeche nahi jaata.
- Kya unhe 0 boriyon par khatam karna hai? Kuch rakh sakte hain, par wo bekaar hain, to sabse accha plan kabhi aisi bori nahi khareedta jo bechta nahi.

### Jawab ke baare me sawaal

- Kya jawab 0 ho sakta hai? **Haan**, jab kisi din ke baad daam kabhi nahi badhte.
- Kya negative ho sakta hai? **Nahi.** Kuch na karna 0 deta hai.
- Kya hum plan print karte hain? **Nahi.** Sirf munafa.

### Stock ke baare me sawaal

- Kya stock bada ho sakta hai? **Haan.** Bade caps ke saath lambi chadhai par Shinde kaka ek saath hazaaron boriyan rakh sakte hain. Hamara tareeka stock khud kabhi nahi rakhta, sirf tickets, to iski koi keemat nahi.
- Kya boriyan rakhne ka kharch hai? **Nahi.** Isiliye din 0 par khareedi bori bina extra kharch din 4 tak ruk sakti hai.
- Agar aakhir me boriyan bachi hon, kya munafa kam hai? Unpar kharch hua paisa pehle hi gina gaya, aur wo kuch wapas nahi laati. To sabse accha plan kabhi godown me boriyon ke saath khatam nahi hota.

Ab input aur output samajh aa gaye. Chalo hal dhoondhte hain.

## Hal tak pahuncho

Pehle kuch examples dekhte hain.

```text
price: 1 5 10      cap: 1 1 2
sell at 5 and keep the sale:   buy 1 at 1, sell at 5, buy 1 at 5, sell at 10   ->  4 + 5 = 9
best:                          buy at 1, buy at 5, sell 2 at 10                ->  20 - 6 = 14
```

**Kyun ye example?** Ye sabse chhota case hai jahan bikri **wapas leni** padti hai. Din 1 par 5 me bechna accha lagta hai (1 me khareedi bori par +4). Par din 2 10 deta hai aur 2 boriyan le sakta hai. Sabse accha plan din 1 par bilkul nahi bechta; wahan khareedta hai. Jo tareeka bikri ko aakhri maanta hai use 14 nahi, 9 milta hai.

```text
price: 1 2 3 4     cap: 1 1 1 1
best: buy on days 0 and 1, sell on days 2 and 3   ->  3 + 4 - 1 - 2 = 4
```

**Kyun ye example?** Har din ek bori hilti hai. Din 1 dono hai: "din 0 ki bori bechne ka din" (munafa 1) aur "baad ke liye bori khareedne ka din" (din 3 par munafa 2). Tareeke ko ek din ko koi bhi bhoomika nibhane deni chahiye, aur baad me bhoomika badalne bhi.

```text
price: 9 7 4       cap: 5 5 5     ->  0
```

**Kyun ye example?** Daam sirf girte hain. Khareedi har bori nuksaan par bikti hai ya bikti hi nahi. Jawab 0 hai, aur code ko koi munafa nahi gadhna chahiye.

Haath se chalane ke liye hum pehla sample lenge: isme ek bikri hai jo baad me aadhi undo hoti hai, ek mehenge din par khareed, aur ek bada aakhri din jo teen alag pehle ke sroton se boriyan leta hai.

Kuch observations:

- Har bechi bori kisi pehle din khareedi gayi thi. To munafa **jodiyon** `(buy day, sell day)` par `price[sell] - price[buy]` ka jod hai, har bechi bori ki ek jodi.
- To samasya khareedi boriyon ko baad ki bikriyon se **matching** hai, jahan har din zyada se zyada `cap[i]` jodiyon me hissa le sakta hai (khareedne wala ya bechne wala, net se gina).
- Jodi tabhi banane laayak hai jab bechne ka daam khareed ke daam se **zyada** ho.
- Agar caps aseemit hote, to jawab bhi aseemit hota: saste din par pahaad khareedo aur mehenge din par becho. Caps hi samasya ko dilchasp banate hain.

### Brute force

Sabse saaf sahi tareeka **stock par dynamic programming** hai. `best[h]` ko `h` boriyan rakhte hue ab tak kamaya sabse zyada paisa maano. Din `i` par `-cap[i]` se `+cap[i]` tak koi bhi badlaav `d` allowed hai, jab tak stock kam se kam 0 rahe:

```python
for p, c in zip(price, cap):
    nxt = [NEG] * (top + 1)
    for h in range(top + 1):
        for d in range(-c, c + 1):      # d > 0: buy d bags, d < 0: sell -d bags
            if 0 <= h + d <= top:
                nxt[h + d] = max(nxt[h + d], best[h] - d * p)
    best = nxt
answer = max(best)
```

Ye bilkul sahi hai, aur hamara `brute.py` yahi use karta hai. Chhote case `1 5 10` caps `1 1 2` par iski table ye rahi, stock 0 se 4 tak (dash ka matlab "ye stock pahunch se bahar"):

```text
day  price cap   h=0   h=1   h=2   h=3   h=4
0    1     1     0     -1    -     -     -
1    5     1     4     -1    -6    -     -
2    10    2     14    4     -6    -16   -26
```

Jawab aakhri row ki sabse acchi value hai, stock 0 par 14. Ek cell padho: din 2 par stock 0 ke saath 14 din 1 ke baad stock 2 (value -6: do boriyan khareedi, 1 aur 5 me) se dono boriyan 10 me bechkar aata hai. Table kabhi nahi batati ki kaunsi bori kaunsi hai, sirf kitni rakhi hain. Par stock saare caps ke jod tak, `5·10^8` tak, ja sakta hai, aur har din `2·cap + 1` badlaav try karta hai: ye sirf tab chalta hai jab caps bahut chhote hon.

Doosra slow tareeka tez wale ke zyada paas hai: har din ko `cap[i]` alag **ek-bori dinon** me baanto same daam ke saath, aur lesson ka ek-bori trading greedy chalao. Ye sahi hai (ek-ek bori theek wahi hai jo caps allow karte hain), par ek-bori dinon ki kul ginti caps ka jod hai, `5·10^8` tak, har ek me heap ka kaam. Ye C++ me bhi kai second hai, aur hamare anti tests ise samay se bahar karne ke liye bane hain.

Chalo seedhe greedy ko bhi fail hote dekhte hain. "Har din, ab tak khareedi sabse sasti boriyon ke khilaaf becho, jab tak daam zyada ho; warna khareedo":

```python
for p, c in zip(price, cap):
    sold = 0
    while sold < c and tickets and tickets[0][0] < p:
        q, k = heapq.heappop(tickets)
        x = min(k, c - sold)
        profit += (p - q) * x
        sold += x
        if k > x:
            heapq.heappush(tickets, (q, k - x))
    heapq.heappush(tickets, (p, c))     # bags that could be bought today
```

`1 5 10` caps `1 1 2` par din 1 din 0 ki bori +4 me bechta hai, jo aakhri hai. Din 2 2 boriyan bech sakta hai, par sirf ek ticket bacha hai (din 1 ki apni bori 5 par): +5. Kul 9. Sahi jawab 14 hai. **Seekh: beech ke daam ki bikri baad ki behtar bikri ko rok sakti hai; greedy ko bikri ko baad ke, oonche din par khiska paana chahiye.**

### Sabse saste ticket ke khilaaf pehle kyun becho

Maan lo aaj sirf ek bori bik sakti hai, aur do tickets aaj ke daam se neeche hain, `q1 < q2` par. `q1` ke khilaaf bechna `p - q1` kamaata hai, `q2` ke khilaaf `p - q2`, jo kam hai. Kya saste ticket ko baad ke din ke liye bachana behtar ho sakta hai? `q1` wala ticket kisi bhi baad ke din `p'` par `p' - q1` ka hai, aur `q2` wala `p' - q2` ka. Baad ka din kuch bhi ho, dono tickets ka **farak** same hai, `q2 - q1`. To aaj sasta aur baad me mehenga use karna ulte kram jitna hi kul deta hai, agar dono use hon; aur agar sirf ek kabhi use ho, to sasta hi use hona chahiye. Yahi chhota **exchange argument** hai jiski wajah se "sabse sasta ticket pehle" har step par surakshit hai.

### Optimal

Ilaaj wahi **undo ticket** hai jo tumne lesson ki rice trading me dekha, ab ginti ke saath. Tickets `(q, k)` ka ek min-heap rakho: "`k` boriyan jo aaj aise bik sakti hain jaise `q` daam par khareedi gayi hon". Har din `i`, daam `p` aur cap `c` ke saath:

1. Sabse saste tickets ke khilaaf **becho** jab tak unka daam `p` se neeche ho aur aaj ka cap khatam na ho. `q` wale ticket ke khilaaf bechi har bori munafe me `p - q` jodti hai. Ticket aadha use ho sakta hai; baaki wapas jaata hai.
2. Agar aaj `s > 0` boriyan biki, to ek **undo ticket** `(p, s)` push karo.
3. Ek **buy ticket** `(p, c)` push karo: aaj ki apni boriyan, jinhe baad ka din "yahan khareed" sakta hai.

Har tarah ke ticket ke khilaaf bechne ka matlab kya hai?

- Din `j` ke **buy ticket** ke khilaaf: din `j` par `q = price[j]` me bori khareedo, aaj `p` me becho. Munafa `p - q`. Seedha.
- Din `j` ke **undo ticket** ke khilaaf: din `j` ne `q = price[j]` me bori bechi thi. Ab hum kehte hain: din `j` wo bori **nahi** bechta; wo aage jaati hai aur aaj `p` me bikti hai. Bori ka khareed daam din `j` ki bikri me pehle hi chuk gaya; bikri ko `q` se `p` par khiskana theek `p - q` jodta hai. To undo ticket din `j` ke bechne ke daam par hai, aur use use karna sudhaar kamaata hai.

To heap ko kabhi jaanna nahi padta ki kaunse tickets buy hain aur kaunse undo. Har ticket bas "ek bori jo aaj bik sakti hai, keemat `q`" hai, aur greedy hamesha sabse saste pehle bechta hai.

Ye raha poora loop:

```python
for p, c in zip(price, cap):
    sold = 0
    while sold < c and tickets and tickets[0][0] < p:
        q, k = heapq.heappop(tickets)
        x = min(k, c - sold)
        profit += (p - q) * x
        sold += x
        if k > x:
            heapq.heappush(tickets, (q, k - x))
    if sold > 0:
        heapq.heappush(tickets, (p, sold))
    heapq.heappush(tickets, (p, c))
```

**Buy ticket ko poora `c` kyun milta hai, `c - sold` kyun nahi?** Kyunki baad ka din aaj ki bikri undo kar sakta hai. Agar aaj `s` boriyan biki aur baad me saari `s` bikriyan undo ho gayi, to aaj bechne ka din nahi raha, aur iska poora cap khareedne ke liye phir khaali hai. `(p, c)` push karna wo option rakhta hai. Aur ye phir bhi surakshit hai: aaj ka net badlaav aakhir me "yahan baad me khareedi boriyan" minus "rakhi gayi bikriyan" hai, aur wo hamesha `-c .. +c` me rehta hai. Chalo ise dhyan se jaanchte hain, kyunki ye naazuk hissa hai:

- Maan lo aaj `s ≤ c` boriyan biki. Baad me aaj ke `u` undo tickets use hote hain (`u ≤ s`) aur aaj ke buy ticket ki `b` boriyan use hoti hain (`b ≤ c`).
- Aaj ka stock me net badlaav `b - (s - u)` = `b - s + u` hai.
- Kyunki `u ≤ s`, net zyada se zyada `b ≤ c` hai. Kyunki `b ≥ 0` aur `u ≥ 0`, net kam se kam `-s ≥ -c` hai.

To baad ke din aaj ke tickets ke saath kuch bhi karein, aakhri plan is din zyada se zyada `c` boriyan hilata hai. Aur stock kabhi negative nahi hota, kyunki har bikri ek ticket use karti hai jo pehle ke din ki bori ke liye khada hai.

Chalo pehle sample par haath se chalate hain: daam `4 2 5 3 7`, caps `1 2 2 1 3`. Heap `price x count` ki tarah dikhaya hai, sabse sasta pehle.

```text
day  p  c   sells (against)                 profit  pushes                heap after
0    4  1   -                               0       buy 4x1               4x1
1    2  2   - (4 is not below 2)            0       buy 2x2               2x2 4x1
2    5  2   2 bags against 2x2: +3 +3       6       undo 5x2, buy 5x2     4x1 5x2 5x2
3    3  1   - (4 is not below 3)            6       buy 3x1               3x1 4x1 5x2 5x2
4    7  3   3x1: +4, 4x1: +3, 5x2 (1): +2   15      undo 7x3, buy 7x3     5x1 5x2 7x3 7x3
```

Munafa 15 hai. Din 4 dheere padho. Ye 3 boriyan bech sakta hai. Sabse sasta ticket din 3 ka buy 3 par hai (+4), phir din 0 ka buy 4 par (+3), phir 5 wale do tickets me se ek (+2). Kaunsa liya jaata hai, munafe ke liye farak nahi; hamara code undo ticket leta hai, jiska matlab "din 2 apni 2 me se sirf 1 bori bechta hai; doosri rukti hai aur din 4 par 7 me bikti hai". Yahi Samasya hisse wala plan hai: din 2 1 bori bechta hai, din 4 3.

Baaki do examples, usi tarah chalaye:

```text
price 1 5 10, cap 1 1 2
day 0: buy 1x1                                    profit 0
day 1: sell 1 against 1x1: +4; undo 5x1, buy 5x1  profit 4
day 2: sell 2: against 5x1 (+5) and 5x1 (+5)      profit 14

price 1 2 3 4, cap 1 1 1 1
day 0: buy 1x1                                    profit 0
day 1: sell against 1x1: +1; undo 2x1, buy 2x1    profit 1
day 2: sell against 2x1: +1; undo 3x1, buy 3x1    profit 2
day 3: sell against 2x1: +2; ...                  profit 4
```

Pehle me din 2 din 1 ke dono tickets use karta hai: ek din 1 ki bikri undo karta hai (us bori par +5 aur), doosra din 1 par nayi bori khareedta hai (+5). Din 1 ka net `1 - 1 + 1 = +1` hai: wo khareedne wala din ban jaata hai, bilkul sabse acche plan jaisa. Doosre me din 1 ke dono tickets (daam 2) use hote hain: ek din 2 se aur ek din 3 se. Milkar unka matlab hai ki din 1 aakhir me bechta hi nahi; wo khareedta hai. Aakhri plan hai "din 0 aur 1 par khareedo, din 2 aur 3 par becho", munafa 4.

### Tickets ginti kyun rakhte hain

Caps 1 ke saath har ticket ek bori hai, aur lesson ka ek-bori tareeka har din zyada se zyada do tickets push karta hai. `10^4` tak caps ke saath, har bori ka ek ticket push karna har din heap me `2·10^4` tak tickets daalta, jo bas bhes badla bori-dar-bori tareeka hai. `(price, count)` rakhna ek hi din aur ek hi tarah ki saari boriyon ko **ek** ticket me rakhta hai. Tab bechna sabse saste ticket se boriyon ka poora block ek step me leta hai, aur din ka sirf aakhri ticket toot sakta hai. Isiliye kaam ab caps par nirbhar nahi.

Girte season par ek jaldi jaanch, `9 7 4` caps 5 ke saath: din 0 `9x5` push karta hai; din 1 ko 7 se neeche koi ticket nahi milta aur `7x5` push karta hai; din 2 ko 4 se neeche koi ticket nahi milta aur `4x5` push karta hai. Kabhi bikri nahi hoti, aur munafa 0 rehta hai, jaisa hona chahiye. `3 6 2 8` jaisi lehar par caps 1 ke saath, din 1 3 ke khilaaf bechta hai (+3) aur `6x1` tickets chhodta hai; din 3 2 ke khilaaf bechta hai (+6), sabse sasta, aur kul 9 hai: 3 me khareedo, 6 me becho, 2 me khareedo, 8 me becho.

### Lesson ki rice trade se is mandi tak

Lesson ki rice trading me har din ek bori hilti thi, aur bechne wala din apna daam **do baar** push karta tha: ek baar undo ticket aur ek baar buy ticket. Hamara tareeka ginti ke saath wahi idea hai. `s` boriyan bechne wala din `(p, s)`, undo ticket, aur `(p, c)`, buy ticket, push karta hai. Jab `c = 1` aur din bechta hai, to ye do baar `(p, 1)` hai, bilkul lesson ka niyam. Jab din nahi bechta, sirf `(p, c)` push hota hai, phir lesson ke ek push jaisa. To agar rice trade yaad hai, to tum ye hal pehle se jaante ho; nayi kala bas har ticket par ginti rakhna aur din ka cap kisi ticket ke beech khatam ho to use todna hai.

### Greedy sahi kyun hai

Ye greedy sabse accha hai iska proof **network flow** se aata hai, jo tum aage ke stage me dekhoge, to yahan har detail ki jagah idea hai.

Dinon ko ek line par stations socho. Bori kisi khareed din par line me ghusti hai (`price[i]` chukakar), daayen muft chalti hai (rakhna muft hai), aur kisi bechne ke din nikalti hai (`price[j]` kamakar). Har station ki ghusne ya nikalne wali boriyon ke liye capacity `cap[i]` hai. Hume boriyan bhejne ka sabse keemti tareeka chahiye.

Greedy din ek-ek karke jodta hai. Jab din `i` aata hai, use use karne ka sabse accha tareeka hai, ek-ek bori karke, din `i` par khatam hone wala sabse munafe wala "raasta" lena: ya to saste pehle din se nayi bori, ya aisi bori jiski pehli bikri din `i` par khiski. Tickets ka heap **saare** aise raaste unke daam ke saath rakhta hai, sabse sasta pehle:

- `q` par buy ticket raasta hai "din `j` par ghuso, aaj niklo", keemat `p - q`;
- `q` par undo ticket raasta hai "jo bori din `j` par nikli thi ab rukti hai aur aaj nikalti hai", keemat `p - q`.

Jab tak faayda ho sabse sasta ticket lena theek "sabse accha sudhaarne wala raasta lo" hai. Flow theory kehti hai ki jab din ek-ek karke jodo aur har naya din apne sabse acche sudhaarne wale raaste le, to nateeja ab tak ke saare dinon ka sabse accha flow hai. Ye is chapter ki nets samasya ke proof jaisa hi aakaar hai: ek aur din ka sabse accha jawab pehle ke sabse acche jawab se kuch simple badlaavon se alag hai, aur heap har simple badlaav ko uski keemat ke saath rakhta hai.

Humne greedy ko stock par exact DP ke khilaaf hazaaron random seasons par bhi jaancha (7 din tak, daam 10 tak, caps 4 tak) aur chhote caps wale lambe seasons par bhi. Har baar milte hain.

> **Note:** Undo ticket us din ke **bechne ke daam** par hai jise wo undo karta hai, bori ke khareed daam par nahi. Kyunki use use karna maujooda bikri ko khiskata hai; bori pehle hi khareedi ja chuki. Agar kabhi har bikri par fee jodo, to yahi daam badalta hai: fee `f` ke saath undo ticket `p - f` par push hona chahiye, taaki bikri khiskane par fee do baar na lage.

### Aur galat mod

**Sirf bache cap ka buy ticket.** `(p, c)` ki jagah `(p, c - sold)` push karna saaf lagta hai: "aaj ne apne cap ka `sold` use kar liya". Par baad ka din wo bikriyan undo kar sakta hai, aur tab aaj ka poora cap phir khaali hai. `1 5 10` caps `1 1 2` par din 1 apni ek bori bechta hai, undo ticket `5x1` aur buy ticket `5x0` (kuch nahi) push karta hai. Din 2 2 boriyan bech sakta hai par 5 par sirf ek ticket paata hai: munafa `4 + 5 = 9`, 14 nahi. `1 2 3 4` caps 1 par bhi yahi hota hai: jawab 4 ki jagah 3 aata hai. **Seekh: ticket ko wo batana chahiye jo bhavishya ke undos ke baad mumkin hai, sirf wo nahi jo abhi khaali hai.**

**Bori-dar-bori.** Har din ko `cap[i]` ek-bori dinon me baantna simple ek-bori tickets ke saath sahi jawab deta hai. Par bade tests par caps `5·10^8` tak judte hain. Ye is samasya ka slow idea hai.

**Sirf local peaks par bechna.** Ek bori bina caps ke liye ek mashhoor trick hai "har chadhai `price[i+1] - price[i]` jodo jab wo positive ho". Caps ke saath us trick ke paas ye jaanne ka koi tareeka nahi ki har chadhai kitni boriyan le ja sakti hai, aur ye bas alag samasya hai. Yahan uski taraf haath mat badhao.

**32-bit munafa.** Bade tests par munafa lagbhag `10^14` tak jaata hai.

Aise trading greedy ko kaise test karo? Stock par DP likho aur dono ko bahut se chhote seasons par chalao: 7 din tak, daam 10 tak, caps 4 tak. Kuch seasons chadhte, kuch girte aur kuch upar-neeche rakho, kyunki undo tickets tabhi maayne rakhte hain jab beech ke daam ke baad ooncha daam aaye. Phir greedy me ek baar me ek cheez badlo (jaise buy ticket ki ginti, ya strict `<`) aur dekho kaunse chhote seasons fail hote hain. Is editorial ka har counter-example waise hi, seconds me, mila.

## Code likho

Agar examples aur plan ho gaye, to ye hissa aasaan hai. Likhne se pehle kuch sanity checks:

- Kya heap ticket ke daam se ordered **min-heap** hai? Haan.
- Kya hum bechna tab rokte hain jab sabse sasta ticket aaj ke daam se **neeche nahi** (barabar kuch nahi kamaata)? Haan.
- Jab ticket aadha use ho, kya hum uski **bachi** ginti wapas push karte hain? Haan.
- Kya hum undo ticket `(p, sold)` sirf `sold > 0` par push karte hain, aur buy ticket `(p, c)` har din **poore** cap ke saath? Haan.
- Kya munafa 64-bit hai? Haan, aur har step ka gunanphal `(p - q) * x` zyada se zyada `10^6 · 10^4 = 10^10` hai, to use bhi 64 bits chahiye.

[[code-tabs]]

C me priority queue nahi, to C version `(price, count)` jodiyon ka chhota min-heap likhta hai. JavaScript version ek chhoti heap class use karta hai; munafa `5·10^14` se neeche rehta hai, `2^53` se kam, to simple `Number` values exact hain. Java daam se ordered `PriorityQueue<long[]>` use karta hai.

C++ me `priority_queue` default me max-heap hai, to sabse saste ticket ko top par rakhne ke liye hum use `greater<>` dete hain; `auto [q, k]` line `pop()` se pehle top ki copy leti hai, kyunki pop ke baad reference galat hoga. Python me tuples `(price, count)` pehle daam se compare hote hain, jo theek wahi kram hai jo chahiye; daam me tie ho to ginti compare hoti hai, jo maayne nahi rakhta. Har language me daam wali line aur caps wali line usi kram me padho jaise input deta hai.

## Jaancho aur seekho

Chalo pehle sample par code ko step by step dekhte hain: har sell frame sabse saste ticket ke khilaaf biki boriyan dikhata hai, aur har undo frame peeche chhoda ticket dikhata hai taaki baad ka din aaj ki bikriyan le sake.

[[visual:onion-dry-run]]

Frames padhte waqt munafe ka peechha karo. Wo sirf sell frames par badhta hai, `(p - q) * x` se. Din 4 par teen sell frames lagaatar hain, har use hue ticket ka ek: 3 ka cap teen alag pehle ke sroton me bant-ta hai.

### Time complexity kya hai?

Har din zyada se zyada do tickets push karta hai, plus zyada se zyada ek "ticket ka bacha hissa" jab aakhri use hua ticket aadha bikta hai. Har doosra pop ek ticket hamesha ke liye hatata hai. To poore season me lagbhag `3n` push aur utne hi pop, har ek `O(log n)`. Time complexity har season ke liye `O(n log n)` hai, aur file par `O(N log N)` jahan `N ≤ 5·10^4`. Ye caps ke size par nirbhar nahi, aur tickets me ginti rakhne ka poora matlab yahi hai.

### Space complexity kya hai?

Heap zyada se zyada lagbhag `2n` tickets rakhta hai: `O(n)`.

### Dilchasp observations

- Heap kabhi nahi rakhta ki kaunse tickets buy hain aur kaunse undo. Dono "yahan `q` keemat par bik sakne wali bori" hain, aur greedy dono ko same maanta hai.
- Koi din khareedne wala ban sakta hai chahe process hote waqt usne becha ho: ye tab hota hai jab uski bikriyan undo hon aur uska buy ticket use ho. Upar wali net jaanch dikhati hai ki cap phir bhi maana jaata hai.
- Saare caps 1 hon to tareeka bilkul lesson ka ek-bori undo-ticket greedy hai: daam ek baar buy ticket ki tarah push karo, aur ek baar aur undo ticket ki tarah jab din beche.
- Jawab theek tab 0 hai jab kisi din ke baad koi oonche daam wala din nahi.
- Munafa sirf badhta hai, ek bikri ek baar, aur undo use kabhi kam nahi karta: bikri ko oonche daam par khiskana sirf jod sakta hai.
- Agar aakhir me heap print karo, to bache tickets wo boriyan hain jo bechne laayak kabhi nahi thi: sab baad ke har daam jitne ya usse mehenge hain.
- Heap me tickets ki ginti har din zyada se zyada do badhti hai, to heap un boriyon ke mukable chhota rehta hai jinke liye wo khada hai.
- Barabar daam wale din kabhi aapas me vyapaar nahi karte: `q` wala ticket sirf `q` se strictly oonche daam wale din use hota hai.
- Dinon ka kram sirf "pehle" aur "baad" ke zariye maayne rakhta hai. Alag kram me same daam wale do seasons ke jawab bahut alag ho sakte hain: `1 9` munafa deta hai, `9 1` nahi.

### Sample ke din 4 par dhyan se nazar

Din 4 wahan hai jahan pehle ke saare faisle milte hain. Iska daam, 7, season me sabse ooncha hai, aur iska cap, 3, sabse bada. Heap me paanch boriyon ke tickets hain: `3x1` (din 3 khareed sakta tha), `4x1` (din 0 khareed sakta tha), `5x2` (din 2 ki bikriyan yahan khiski ja sakti thi) aur `5x2` (din 2 khareed bhi sakta tha). Greedy sabse sasti teen boriyan leta hai: 3, 4 aur ek 5. Agar din 4 ka cap 5 hota, to ye chhe me se paanch boriyan leta: `4 + 3 + 2 + 2 + 2 = 13` aur, munafa 19. Ye din 2 ke dono undo tickets aur uske buy ticket ki ek bori use karta hai, to din 2 ka net `1 - 2 + 2 = +1` hai: din 2 do bechne ki jagah ek bori **khareedta** hai, apne cap 2 ke andar. Tab stock `1, 3, 4, 5, 0` chalta hai aur paisa `-4 - 4 - 5 - 3 + 35 = 19`. Aise badlaav haath se karna ticket ke hisaab par bharosa karne ka sabse accha tareeka hai.

### Jodiyon me sochna

Aakhri jawab padhne ka ek aur tareeka hai jodiyon ki list "din `j` par khareedi, din `k` par bechi". Pehle sample ke liye ek aisi list hai:

```text
bag 1: bought day 0 at 4, sold day 4 at 7   ->  +3
bag 2: bought day 1 at 2, sold day 2 at 5   ->  +3
bag 3: bought day 1 at 2, sold day 4 at 7   ->  +5
bag 4: bought day 3 at 3, sold day 4 at 7   ->  +4
total                                        ->  15
```

Har din net me zyada se zyada apne cap jitni jodiyon me hissa leta hai: din 1 2 khareedta hai (cap 2), din 2 1 bechta hai (cap 2), din 4 3 bechta hai (cap 3). Greedy ye list kabhi nahi banata, par uski har bikri theek ek jodi ka munafa jodti hai, aur har undo jodi `(j, k)` ko `(j, k')` me badalta hai, jahan `k'` baad ka, ooncha din hai. Isiliye chalta munafa hamesha kisi valid jodi list ki value hai.

### Undo ticket kya nahi hai

Undo ticket pehle ki bikri ka paisa wapas nahi deta, aur nayi bori nahi khareedta. Ye sirf bikri ko baad ke din **khiskata** hai. Isiliye iska daam pehle ki bikri ka daam hai: bori ka munafa `old - buy` se `new - buy` hota hai, `new - old` ka badlaav. Agar undo ticket ko bori ke khareed daam par rakho, to bori ka munafa do baar gina jaata hai. Agar undo ticket bhool jao, to bikri kabhi khisak nahi sakti. Dono galtiyan teen din `1 5 10` caps `1 1 2` par galat jawab deti hain.

### Aam galtiyan

- Undo tickets nahi: beech ke daam ki bikri aakhri, `1 5 10` caps `1 1 2` 14 ki jagah 9 deta hai.
- `c` ki jagah `c - sold` ka buy ticket: usi case par 9, aur caps 1 ke saath `1 2 3 4` par 4 ki jagah 3.
- Aadhe use hue ticket ka bacha hissa wapas push karna bhool jaana: boriyan heap se gayab ho jaati hain.
- Aaj ke daam ke **barabar** daam wale ticket ke khilaaf bechna: munafe ke liye bekhatar, par cap barbaad karta hai aur bekaar tickets jodta hai; strict `<` use karo.
- Ek-ek bori vyapaar: sahi par bade tests par lagbhag `5·10^8` steps.
- 32-bit munafa, ya 32-bit gunanphal `(p - q) * x`.
- Galti se max-heap: wo **sabse mehenge** tickets ke khilaaf pehle bechega.

### Tests har galti ko kaise pakadte hain

"Sasta, beech, ooncha" triples se bane seasons, oonche din par bade cap ke saath, gayab undo tickets aur chhote buy tickets pakadte hain: beech ki bikri khiskani padti hai. Leharon wale daam ke seasons bikri aur undo baar-baar karwate hain. Bade caps wale chadhte seasons munafe ko `2^31` se bahut aage le jaate hain. Jin seasons me har cap `10^4` ke paas hai wo bori-dar-bori tareeka rokte hain. Girte seasons jaanchte hain ki jawab 0 bina gadhe munafe ke aaye.

### Edge cases jo hamare tests jaanchte hain

Ek akela din (khareed ke baad kuch bech nahi sakte, to 0); chadhai aur girawat wale do din; saare daam barabar (jawab 0); sirf girte daam; saare caps 1 (lesson ka ek-bori case); aakhri din bahut bada cap; sabse bade daam aur caps; aur ek file me hazaaron chhote seasons, jo ye bhi jaanchta hai ki har season ke liye heap aur munafa naye shuru hote hain.

### Interview follow-ups

- "Har bikri par har bori `f` fee lagti hai." Sirf tab becho jab `q + f < p`, `p - q - f` kamao, aur undo ticket `p - f` par push karo (taaki bikri baad me khiskane par fee do baar na lage).
- "Godown zyada se zyada `K` boriyan rakhta hai." Ab stock ki upari seema bhi hai, aur simple heap kaafi nahi; samasya dinon ke beech edges par capacities wala min-cost flow ban jaati hai.
- "Khareed aur bikri ke daam alag hain (spread)." Shuruaat ke liye buy tickets khareed ke daam par aur undo tickets din ke bechne ke daam par push karna swabhaavik hai; bharosa karne se pehle use chhote cases par stock wale DP se milao, jaise humne yahan kiya.
- "Plan print karo." Har ticket ke saath wo din rakho jahan se wo aaya, aur har bikri ki jodi note karo; phir jodiyon se har din ka net nikaalo.
- "Ek samay me stock me sirf ek bori." Ye purani single-share samasya hai, jahan sabse accha plan bina overlap ki khareed-bikri jodiyon ka set hai; ise alag, simple greedy ya chhota DP hal karta hai.
- "Poore season me zyada se zyada `k` bikriyan." Heap akela dinon ke paar bikriyan nahi gin sakta, kyunki undo bikri jodta nahi, khiskata hai. Iske liye bikriyon ki ginti par DP, ya greedy ke upar penalty search chahiye.
- "Season ke har prefix ka jawab do." Har din ke baad chalta munafa us din kate season ka sabse accha munafa hai, to ek pass saare jawab print karta hai.

**Reflection: jab koi bikri baad me jaldi ki lag sakti ho, to us bikri ke daam par ek ticket peeche chhodo, taaki behtar din use le sake; tickets par ginti ke saath heap bade caps ko `O(n log n)` me sambhalta hai, aur khareed, bikri aur undo ka hisaab har din ko uske cap ke andar rakhta hai.**
