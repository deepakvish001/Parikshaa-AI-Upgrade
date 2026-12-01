## Samasya

**Diye gaye coin values se theek `k` rupaye dene ka har tareeka print karo, jahan har value kitni bhi baar use ho sakti hai. Har tareeke ko uske coins non-decreasing kram me likho, tareekon ko dictionary order me list karo, aur phir print karo ki kitne hain.**

```text
Input        Output
2 6          2 2 2
3 2          3 3
             2
```

Sort karne par coins 2 aur 3 hain. Teen 2 milkar 6 banate hain. Do 3 milkar 6 banate hain. Har doosri koshish ya to 6 se upar chali jaati hai ya 1 rupaya bache hue atak jaati hai, jise koi coin nahi de sakta. To 2 tareeke hain.

## Samasya samjho

Turant code par mat koodo. Agar pehle ek system se samasya samjhoge, to baad me galti kam hogi.

> **Note:** Interview me har "target tak pahuncho" wali samasya ke liye do sawaal poochho: "Kya main ek hi item ek se zyada baar use kar sakta hoon?" aur "Kya `2 3` `3 2` se alag hai?" Yahan jawab hain "haan" aur "nahi". Pehla tay karta hai ki agli call kahan se shuru hogi; doosra tay karta hai ki hum combinations list kar rahe hain ya orders.

Chalo statement ko uske **key hisson** me todte hain:

- **`m` coin values** hain, sab alag, **kisi bhi kram me** di gayi.
- Har value **kitni bhi baar** use ho sakti hai: coins ki koi seema nahi.
- Ek **combination** **theek `k`** banata hai. Zyada dena mana hai.
- **Kram maayne nahi rakhta**: `2 3` aur `3 2` ek combination hain, ek baar likha, **non-decreasing** kram me.
- Combinations **dictionary order** me aate hain.
- Agar **koi** combination nahi, to output sirf line `0` hai.
- `findCombos` **recursive** hona chahiye, wo **sorted** coins par kaam karta hai, agli call **wahi start position** rakhti hai (taaki coin repeat ho sake), aur loop us pehle coin par **ruk** jaata hai jo baaki se bada hai.

Koi logic likhne se pehle, chalo function ka dhaancha likh lete hain jise hum bharenge:

```cpp
int findCombos(const vector<int>& coins, int start, int left, vector<int>& cur, string& lines) {
    // base case: left == 0: cur is one combination: write it, return 1
    // for i from start: if coins[i] > left, stop (the coins are sorted)
    //     push coins[i], recurse with start = i and left - coins[i], pop
    // return the number of combinations found below this call
}
```

Har line abhi nahi pata. Par ye pata hai ki andar kya jaata hai (ab tak diye coins, jo abhi dena baaki hai, aur agla sabse chhota coin jo hum use kar sakte hain) aur bahar kya aata hai (judi hui lines, aur ek ginti).

### Input ke baare me sawaal

- Kya coins sorted hain? **Nahi.** Hume khud sort karne honge.
- Kya do coins ki value same ho sakti hai? **Nahi.** Saari values alag hain.
- Kya koi coin `k` se bada ho sakta hai? **Haan.** Wo bas kabhi use nahi hota.
- Kya koi combination bilkul na ho, aisa ho sakta hai? **Haan.** Jaise coins `2 4` aur `k = 9`.
- `k` kitna bada hai? **Zyada se zyada 60.** To ek combination me zyada se zyada 60 coins.
- Kitne combinations ho sakte hain? **Zyada se zyada 6000**, statement iska vaada karta hai. Isse output 750 KB se kam rehta hai.

### Output ke baare me sawaal

- Kitni lines? **Har combination ki ek, aur ginti ki ek.**
- Kya line ke andar kram apni marzi ka hai? **Nahi.** Non-decreasing.
- Kya lines ka kram apni marzi ka hai? **Nahi.** Dictionary order.
- Agar koi nahi ho to? **Sirf `0`.**

Ab hum input aur output samajh gaye. Chalo hal dhoondhte hain.

## Hal tak pahuncho

Chalo pehle kuch examples dekhte hain.

```text
coins 2 4, k = 9
0
```

**Kyun ye example?** Iska koi jawab nahi. Har coin even hai, to har jod even hai, aur 9 odd hai. Achhi search jaldi khatam hoti hai aur sirf ginti print karti hai. Ye ye bhi yaad dilata hai ki "koi combination nahi" ek normal case hai, error nahi.

```text
coins 3 2, k = 6    (sorted: 2 3)
2 2 2
3 3
2
```

**Kyun ye example?** Ye pehla sample hai. Ye **reuse** dikhata hai: `2 2 2` ek hi coin teen baar use karta hai. Ye ek dead end bhi dikhata hai: `2 2` ke baad sirf 2 bacha hai, aur 3 bada hai. Kyunki coins sorted hain, hume wahin pata chal jaata hai ki baad ka har coin bhi bada hai.

```text
coins 5 1 2, k = 5    (sorted: 1 2 5)
1 1 1 1 1        starts with 1
1 1 1 2
1 2 2
5                starts with 5
4
```

**Kyun ye example?** Ye doosra sample hai. Input sorted nahi, par output dictionary order me hai. Lines apne pehle coin ke hisaab se blocks me aati hain. Block "1 se shuru" baaki 4 ko **kam se kam 1** ke coins se dene ka har tareeka hai; block "5 se shuru" 0 ko kam se kam 5 ke coins se dene ka har tareeka hai, jo bas khaali baaki hissa hai.

Hand run aur dry run ke liye hum pehla sample lenge: usme har tarah ka step hai aur wo itna chhota hai ki dimaag me rakh sako.

Kuch observations:

- Har combination ko non-decreasing kram me likhne se use **ek** roop milta hai. To agar hum sirf non-decreasing lists banayein, har combination theek ek baar aata hai.
- Non-decreasing list me agla coin **kam se kam pichhle coin** jitna hai. Sorted coins par iska matlab: agle coin ki position **kam se kam pichhle coin ki position** hai, wahi position bhi shaamil. Yahi start index hai, aur wo `i` par rehta hai.
- Har coin kam se kam 1 hai, to har step par `left` ghatta hai. Zyada se zyada `k` coins ke baad wo 0 par pahunchta hai ya atak jaata hai. Recursion zyada se zyada `k + 1` calls gehri hai.
- Sorted coins par, jaise hi koi coin `left` se bada ho, baad ke saare bhi bade hain. To loop **break** kar sakta hai, sirf skip nahi.

### Brute force

Har lambai `r` ke liye coins ki har non-decreasing list try karo, aur jinka jod `k` hai unhe rakho. Python ka `combinations_with_replacement(coins, r)` theek lambai `r` ki non-decreasing lists deta hai. Sabse lambi kaam ki lambai `k` ko sabse chhote coin se bhaag dene par milti hai. Aakhir me mili lists sort karo.

Chalo pehle sample par haath se chalaate hain, coins `2 3`, `k = 6`:

```text
r = 1:  (2) = 2     (3) = 3
r = 2:  (2, 2) = 4  (2, 3) = 5  (3, 3) = 6  keep
r = 3:  (2, 2, 2) = 6  keep   (2, 2, 3) = 7  (2, 3, 3) = 8  (3, 3, 3) = 9
found: (3, 3), (2, 2, 2)   sorted: (2, 2, 2), (3, 3)
count = 2
```

```python
found = []
for r in range(1, k // coins[0] + 1):
    for combo in combinations_with_replacement(coins, r):
        if sum(combo) == k:
            found.append(combo)
found.sort()
```

Ye hamara `brute.py` hai. Ye sahi hai, par ye bahut si lists sirf phenkne ke liye banata hai: yahan 2 jawabon ke liye 9 lists. Coins `1 2 3 4 7` aur `k = 60` ke saath `r` 60 tak jaata hai aur millions lists hain. Ise aakhir me sort bhi chahiye, kyunki ye chhote jawab pehle dhoondhta hai. Hume aisi search chahiye jo sirf wahan jaaye jahan jawab abhi bhi mumkin ho aur jawab pehle se kram me likhe.

### Optimal

Chalo **leap of faith** use karte hain. Hum ek vaada karte hain:

> `findCombos(start, left, cur)` dictionary order me har wo combination print karta hai jo `cur` ke coins se shuru hota hai aur baaki `left` ko position `start` se aage ke coins se deta hai, aur lautata hai ki kitne print kiye.

Is vaade ke saath function chhota hai:

- **Base case:** `left == 0`. Bill chuk gaya: `cur` ko ek line ki tarah likho aur `1` lautao.
- **Recursive case:** `start` se har `i` ke liye: `c = coins[i]` lo. Agar `c > left`, **break**. Warna `c` push karo, `findCombos(i, left − c, cur)` call karo, uski ginti `ways` me jodo, aur `c` pop karo. `ways` lautao.

```python
def find_combos(coins, start, left, cur, lines):
    if left == 0:
        lines.append(" ".join(map(str, cur)))
        return 1
    ways = 0
    for i in range(start, len(coins)):
        c = coins[i]
        if c > left:
            break
        cur.append(c)
        ways += find_combos(coins, i, left - c, cur, lines)
        cur.pop()
    return ways
```

Pehli call se pehle hum coins **sort** karte hain. Wahi ek line output ka kram sahi aur break ko surakshit banati hai.

Har combination ek baar kyun print hota hai? Search sirf aisi lists banati hai jinki coin positions kabhi neeche nahi jaatin, jo sorted coins par non-decreasing lists hain. Har combination ka theek ek non-decreasing roop hai, aur search wahan theek ek raaste se pahunchti hai.

Kram sahi kyun hai? Loop coins ko chhote se bade try karta hai, aur vaade ke hisaab se coin `c` wali call wo sab print karti hai jo `c` ke saath aage badhta hai, loop ke aage jaane se pehle. To lines is jagah ke coin ke hisaab se blocks me aati hain, chhota pehle. Block ke andar ek level neeche wahi niyam chalta hai. Yahi dictionary order hai. Kya koi chhota jawab kisi lambe ka prefix ho kar galat jagah aa sakta hai? Nahi: dono ka jod `k` hai aur har coin positive hai, to ek kabhi doosre ka prefix nahi ho sakta.

Break surakshit kyun hai? Coins sorted hain. Agar `coins[i] > left`, to `j > i` wala har `coins[j]` aur bhi bada hai. Unme se koi abhi use nahi ho sakta, to loop rokne se kuch nahi khota.

Chhoti calls par bharosa kyun karein? Har call ka `left` uske caller se chhota hai, kyunki `c ≥ 1`. Jab `left` 0 par pahunchta hai hum base case me hain, jo pakka sahi hai. Agar `left` abhi positive hai par har coin bada hai, to loop kuch nahi karta aur 0 lautata hai, jo bhi sahi hai: dene ka koi tareeka nahi. Ye `left` par induction hai.

#### Teen samasyayein, teen start niyam

Is samasya ko is chapter ki pichhli do samasyaon ke bagal me rakhna madad karta hai.

```text
seating orders   loop from 0 every time, skip used ones     -> orders (permutations)
teams of k       loop from p + 1 (after the last pick)      -> groups, each item once
coin combos      loop from i (the last pick itself)         -> groups, items reusable
```

Teeno functions ka code lagbhag ek jaisa hai. Sirf wo jagah badalti hai jahan loop shuru hota hai, aur wahi ek chunaav tay karta hai ki hum kya list karte hain.

#### Pehle sample ka recursion tree

Har node `left` aur `cur` dikhata hai. Ek edge ek diya gaya coin hai. `stop` wala node wahan hai jahan loop break karta hai kyunki agla coin bahut bada hai.

```text
                        left 6, []
                   2 /             \ 3
           left 4, [2]             left 3, [3]
           2 /      \ 3                | 3
   left 2, [2 2]    left 1, [2 3]     left 0, [3 3]
      2 |  3: stop    2: stop           write "3 3"
   left 0, [2 2 2]
   write "2 2 2"
```

Jo leaves `left 0` tak pahunchti hain, left se right padho, to wo output ki lines hain. Node `left 1, [2 3]` position 1 (coin 3) se shuru hota hai kyunki uska pichhla coin 3 tha, to wo 2 par wapas nahi ja sakta; aur 3, 1 se zyada hai, to wo turant ruk jaata hai. Tree me 7 calls aur 2 jawab hain.

#### Stack frames, step by step

```text
f(start=0, left=6, cur=[])       i = 0: give 2, cur=[2]
  f(start=0, left=4, cur=[2])      i = 0: give 2, cur=[2, 2]
    f(start=0, left=2, cur=[2, 2])   i = 0: give 2, cur=[2, 2, 2]
      f(start=0, left=0)               leaf: write "2 2 2", returns 1
    f(left=2)                        ways = 1; pop; i = 1: coin 3 > 2, break; returns 1
  f(left=4)                        ways = 1; pop; i = 1: give 3, cur=[2, 3]
    f(start=1, left=1, cur=[2, 3])   i = 1: coin 3 > 1, break; returns 0
  f(left=4)                        ways = 1; pop; loop ends, returns 1
f(left=6)                        ways = 1; pop; i = 1: give 3, cur=[3]
  f(start=1, left=3, cur=[3])      i = 1: give 3, cur=[3, 3]
    f(start=1, left=0)               leaf: write "3 3", returns 1
  f(left=3)                        ways = 1; pop; loop ends, returns 1
f(left=6)                        ways = 2; pop; loop ends, returns 2
```

Aakhri line `2` print karti hai. Har push ka usi frame me pop hai, to aakhir me `cur` khaali hai.

> **Note:** `left` **by value** pass hota hai, to wo khud theek ho jaata hai: call lautne ke baad caller ke paas apna `left` rehta hai. Sirf `cur` shared hai aur use pop chahiye. Java me `cur.remove(cur.size() - 1)` se pop karo, index se; `cur.remove(Integer.valueOf(c))` us value ka **pehla** coin hatayega, jo value repeat hone par alag jagah hai.

#### Ek galat mod jo dekhne laayak hai

Pehli galti hai team-picking code ko bilkul copy karke `findCombos(i + 1, ...)` call karna. Tab har coin value sirf ek baar use ho sakti hai. Pehle sample par kuch kaam nahi karta: 2 phir 3 se 5 banta hai, akela 3 se 3, aur output bas `0` hai. Coins `1 2` aur `k = 10` par jawab 6 tareeke hai, aur ye code ek bhi nahi dhoondhta. **Seekh: "reusable" ka matlab hai agli call wahi coin phir chun sakti hai, to wo `i` se shuru hoti hai, `i + 1` se nahi.**

Doosri galti hai har call ko position 0 se shuru karna. Code ab bhi dene ka har tareeka dhoondhta hai, par har ek ko **har kram** me. Doosre sample par ye baaki lines ke saath `1 1 1 2`, `1 1 2 1`, `1 2 1 1`, `1 2 2`, `2 1 1 1`, `2 1 2`, `2 2 1` print karta hai, 4 ki jagah 9 lines. Coins `1 2` aur `k = 60` par ye 2 trillion se zyada orders print karne ki koshish karta. **Seekh: groups list karne ke liye agla coin kabhi pichhle se chhota mat hone do.**

Teesri galti hai break rakhna par sort bhool jaana. Break kehta hai "ye coin bada hai, to baad ke saare coins bade hain", jo sirf sorted coins par sach hai. Coins `50 1 3` aur `k = 4` par loop pehle 50 dekhta hai, break karta hai, aur `0` print karta hai, jabki `1 1 1 1` aur `1 3` maujood hain. Doosre sample par ginti sanyog se sahi hai, par `5` pehle print hota hai, to kram galat hai. **Seekh: jo break sorted input par tika hai use sort chahiye. Ya to sort karo, ya `break` ki jagah `continue` use karo aur speed chhod do.**

## Code likho

Agar examples aur plan ho gaye, to ye hissa aasaan hai. Likhne se pehle kuch sanity checks:

- Kya pehli call se pehle coins sort hote hain? Haan.
- Kya base case `left == 0` hai, loop se pehle check hota hai? Haan.
- Kya test `c > left` hai (sach me bada), taaki `left` ke barabar coin phir bhi use ho? Haan.
- Kya agli call ko `i` milta hai, na `i + 1` na `0`? Haan.
- Kya ye `break` hai, aur kya sort ki wajah se surakshit hai? Haan.
- Kya har push ka ek pop hai, Java me index se? Haan.
- Kya ginti 0 hone par bhi print hoti hai? Haan, akeli line ki tarah.
- C me, kya buffer kaafi bada hai? Zyada se zyada 120 characters ki 6000 lines `6000 × 121` bytes me aa jaati hain.

[[code-tabs]]

Dekho ye hissa kitna chhota hai. Asli kaam sochne me tha.

## Jaancho aur seekho

Chalo pehle sample par code dekhte hain, coins `3 2` aur `k = 6`. Frames har diya gaya coin dikhate hain, wo do leaves jahan kuch nahi bachta, aur wo do jagah jahan loop jaldi rukta hai.

[[visual:coin-dry-run]]

### Time complexity kya hai?

Har call sum zyada se zyada `k` wali coins ki ek non-decreasing list hai, aur har call apna loop zyada se zyada `m` coins par chalati hai. Jo calls `left = 0` tak pahunchti hain wo jawab hain; baaki ya to jawab tak le jaati hain ya chhote dead ends hain, jinhe break kaat deta hai. Hamare tests ke sabse bade output ke liye, coins `1 2 3 4 7` aur `k = 60`, search 5416 jawabon ke liye 76498 calls karti hai, aur ek line me zyada se zyada 60 coins hain. To time lagbhag output ka size guna ek chhota factor hai, kuch milliseconds. Time complexity ka koi saaf formula nahi, par wo kabhi output ke size se neeche nahi ho sakti, jo hume waise bhi likhna hai. Brute force usi test ke liye millions lists banata.

### Space complexity kya hai?

Stack me zyada se zyada `k + 1` frames hain aur `cur` me zyada se zyada `k` coins, to search `O(k)` leti hai. Ikattha output zyada se zyada 6000 lines hai.

### Dilchasp observations

- Is chapter ke teen start niyam (used array ke saath 0, `p + 1`, `i`) orders, bina reuse ke groups, aur reuse wale groups ko cover karte hain.
- Sirf ginti classic **coin change** ginti hai, jise agla stage search ki jagah ek table se hal karta hai. Hamara validator 6000 ki seema jaanchne ke liye wahi table use karta hai.
- Pehli line sabse chhota coin utni baar use karti hai jitna koi bhi combination kar sakta hai; aakhri line us sabse bade coin se shuru hoti hai jo combination shuru kar sakta hai.
- `k` se bada coin kabhi use nahi hota, aur `k` ke barabar coin hamesha akele ek line hai.

### Aam galtiyan

- `i + 1` dena: reuse nahi, jawab kho jaate hain.
- Har baar `0` dena: combinations ki jagah orders.
- Bina sort ke `break`: asli jawab katte hain, aur kram galat.
- `c > left` ki jagah `c >= left`: wo coin chhoot jaata hai jo baaki theek chukata hai.
- Jawab na hone par ginti wali line bhoolna.
- Java me index ki jagah value se hatana.

### Hamare tests kaunse edge cases jaanchte hain

1 ka ek akela coin; bilkul koi combination nahi (saare even coins aur odd bill, ya har coin bahut bada); bill ke barabar coin; unsorted coins; input me sabse bada coin pehle; girte kram me coins; do alag coins ka theek ek combination; bade coins ke saath coin 1; sirf coin 1 ke saath `k = 60` (sabse lambi line); aur `k = 60` ke saath coins `1 2 3 4 7`, sabse lamba output, 5416 lines.

### Interview follow-ups

- "Har coin zyada se zyada ek baar use ho sakta hai, par input me kuch values repeat hoti hain." `i + 1` do, aur repeated lines se bachne ke liye `coins[i]` ko chhodo jab `i > start` aur `coins[i] == coins[i − 1]`. Ye is chapter me `unique-order-totals` hai.
- "Sirf tareeke gino, `k` `10^5` tak." Search bahut dheemi hai; coin change table use karo: har coin `c` ke liye `ways[s] += ways[s − c]`.
- "`k` dene ke liye sabse kam coins." Wahi tree, alag sawaal; iska table version bhi classic hai.
- "Har coin value ki ginti seemit hai." Har value ka counter rakho aur khatam hone par reuse band karo.
- "Kram maayne rakhta hai: `2 3` aur `3 2` alag hain." Tab 0 se shuru karna bilkul sahi hai, aur ginti compositions ki ginti hai.

**Reflection: coin samasya team samasya hai bas ek number badla hua, `i + 1` ki jagah `i`; aur break sirf ek sort ki wajah se kaam karta hai, jo yaad dilata hai ki search ka har shortcut kisi aisi cheez par tika hai jo hum input ke baare me jaante hain.**
