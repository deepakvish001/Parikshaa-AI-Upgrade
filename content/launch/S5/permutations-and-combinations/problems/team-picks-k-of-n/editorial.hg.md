## Samasya

**Players `1` se `n` me se theek `k` players ki har team print karo, har team ke numbers badhte kram me, aur teams dictionary order me. Phir print karo ki kitni teams hain.**

```text
Input        Output
3 2          1 2
             1 3
             2 3
             3
```

Player 1 ya to player 2 ke saath ja sakta hai ya player 3 ke saath. Phir player 2, player 3 ke saath ja sakta hai. 3 se shuru hone wali team ko 3 ke baad ek doosra player chahiye, aur koi nahi hai. To 3 teams hain.

## Samasya samjho

Turant code par mat koodo. Agar pehle ek system se samasya samjhoge, to baad me galti kam hogi.

> **Note:** Interview me har "chuno" wali samasya ka pehla sawaal hai: "kya group ke andar kram maayne rakhta hai?" Agar rakhta hai, to tum orders (permutations) list kar rahe ho. Agar nahi, to tum groups (combinations) list kar rahe ho, aur `1 3` aur `3 1` ek hi jawab hain. Yahan nahi rakhta.

Chalo statement ko uske **key hisson** me todte hain:

- Players numbers **`1` se `n`** hain.
- Ek **team** me **theek `k`** alag players hain, aur wo ek **group** hai: andar ka kram maayne nahi rakhta.
- Har team **ek baar** likhi jaati hai, numbers **badhte kram** me. Yahi uska ek standard roop hai.
- Teams **dictionary order** me aati hain: pehle numbers milao, phir doosre numbers, aur aise hi aage.
- Teams ke baad unki **ginti** print karo. Ye binomial number `C(n, k)` hai, par hum apni recursion ki leaves ginenge.
- `pickTeams` **recursive** hona chahiye, use **start index** use karna hai taaki agla pick hamesha pichhle se bada ho, aur use aisa player try nahi karna jiske baad **bahut kam players** bachen.

Koi logic likhne se pehle, chalo function ka dhaancha likh lete hain jise hum bharenge:

```cpp
int pickTeams(int n, int k, int start, vector<int>& cur, string& lines) {
    // base case: cur has k players: write one line, return 1
    // for p from start while enough players are left after p:
    //     push p, recurse with start = p + 1, pop p
    // return the number of teams found below this call
}
```

Har line abhi nahi pata. Par ye pata hai ki andar kya jaata hai (ab tak chune players, aur agle pick ka sabse chhota mumkin number) aur bahar kya aata hai (judi hui lines, aur ek ginti).

### Input ke baare me sawaal

- Kya `k` 1 ho sakta hai? **Haan.** Tab har player akela ek team hai: `n` lines.
- Kya `k` `n` ke barabar ho sakta hai? **Haan.** Tab theek ek team hai: sab log.
- Kya `k` 0 ya `n` se zyada ho sakta hai? **Nahi.** `1 ≤ k ≤ n`.
- `n` kitna bada hai? **Zyada se zyada 17.**
- 17 kyun, zyada kyun nahi? **Output.** 9 numbers ki `C(17, 9) = 24310` teams lagbhag 528 KB hain. `C(18, 9) = 48620` teams 1 MB se zyada ho jaatin.

### Output ke baare me sawaal

- Kitni lines? **`C(n, k) + 1`**: har team ki ek aur ginti ki ek.
- Kya line ke andar kram apni marzi ka hai? **Nahi.** Badhta hua.
- Kya lines ka kram apni marzi ka hai? **Nahi.** Dictionary order.
- Kya ginti `int` me overflow ho sakti hai? **Nahi.** Wo zyada se zyada 24310 hai. Par jo formula use factorials se nikalta hai wo overflow ho sakta hai, jaisa hum dekhenge.

Ab hum input aur output samajh gaye. Chalo hal dhoondhte hain.

## Hal tak pahuncho

Chalo pehle kuch examples dekhte hain.

```text
n = 3, k = 3
1 2 3
1
```

**Kyun ye example?** Ye case `k = n` hai. Sirf ek team hai, aur achhi search ko wo bina kuch aur try kiye mil jaani chahiye. Ye wo example hai jo dikhata hai ki prune kyun zaroori hai.

```text
n = 3, k = 2
1 2
1 3
2 3
3
```

**Kyun ye example?** Ye pehla sample hai. Ye **start index** dikhata hai: jab team 2 se shuru hoti hai, aage sirf 3 aa sakta hai, kyunki 1 pehle hi pehle player ki tarah use ho chuka. Ye ek aisa pehla player bhi dikhata hai jo kabhi try nahi hota: 3.

```text
n = 5, k = 3
1 2 3        block "starts with 1": 6 teams
1 2 4
1 2 5
1 3 4
1 3 5
1 4 5
2 3 4        block "starts with 2": 3 teams
2 3 5
2 4 5
3 4 5        block "starts with 3": 1 team
10
```

**Kyun ye example?** Ye doosra sample hai. Output pehle player ke hisaab se blocks me hai. Pehle player 1 ka block players `2` se `5` me se 2 ki har team hai, har ek ke aage 1. Ye wahi samasya phir se hai, chhoti.

Hand run aur dry run ke liye hum pehla sample lenge: usme har tarah ka step hai aur wo itna chhota hai ki dimaag me rakh sako.

Kuch observations:

- Badhte kram me likhi team **ek** list hai, to badhti lists list karna har team ko theek ek baar list karta hai.
- Badhti list me agla number **pichhle se bada** hota hai. To agle pick ko sirf ye jaanna hai ki kahan se shuru kare: `start = last + 1`.
- Pehle player `p` ka block `p + 1` se `n` tak `k − 1` ki har team hai. To `C(5, 3) = C(4, 2) + C(3, 2) + C(2, 2) = 6 + 3 + 1 = 10`.
- Agar `p` chuna gaya aur `need` jagah abhi khaali hain (`p` ki jagah ko milakar), to `p` ke baad wale players ko `need − 1` jagah bharni hain. Wo `n − p` hain, to hume `n − p ≥ need − 1` chahiye, yaani `p ≤ n − need + 1`.

### Brute force

Python me theek isi ke liye ek library function hai. `itertools.combinations(range(1, n + 1), k)` `k` numbers ka har group deta hai, har ek badhte kram me, dictionary order me.

Chalo pehle sample par haath se chalaate hain:

```text
combinations([1, 2, 3], 2)
  (1, 2)
  (1, 3)
  (2, 3)
count = 3
```

```python
out = [" ".join(map(str, c)) for c in combinations(range(1, n + 1), k)]
out.append(str(len(out)))
```

Ye hamara `brute.py` hai. Ek aur brute idea pichhle chapter se aata hai: pick ya skip se saare `2^n` subsets list karo aur size `k` wale rakho. Ye bhi chalta hai, par ye saare `2^17 = 131072` subsets par chalta hai chahe `k = 1` ho. Dono ideas recursion chhupa dete hain, aur agli samasyaon ko wo chahiye, to chalo use banate hain.

### Optimal

Chalo **leap of faith** use karte hain. Hum ek vaada karte hain:

> `pickTeams(start, cur)` dictionary order me har wo team print karta hai jo `cur` ke players se shuru hoti hai aur baaki players `start` se `n` me se bharti hai, aur lautata hai ki kitni print ki.

Is vaade ke saath function chhota hai:

- **Base case:** `cur` me `k` players hain. Team bhar gayi: use ek line ki tarah likho aur `1` lautao.
- **Recursive case:** `need = k − len(cur)` lo, khaali jagah. Har `p` ke liye `start` se `n − need + 1` tak: `p` push karo, `pickTeams(p + 1, cur)` call karo, uski ginti `ways` me jodo, aur `p` pop karo. `ways` lautao.

```python
def pick_teams(n, k, start, cur, lines):
    if len(cur) == k:
        lines.append(" ".join(map(str, cur)))
        return 1
    need = k - len(cur)
    ways = 0
    for p in range(start, n - need + 2):
        cur.append(p)
        ways += pick_teams(n, k, p + 1, cur, lines)
        cur.pop()
    return ways
```

`range` `n − need + 2` par khatam hota hai kyunki Python ka `range` apne end se ek pehle ruk jaata hai, to aakhri `p` `n − need + 1` hai.

Har team theek ek baar kyun print hoti hai? Har team ka ek badhta roop `a1 < a2 < ... < ak` hai. Search theek ye chunaav karti hai: `a1`, phir `a1 + 1` se `a2`, aur aise hi aage, to wo us roop tak ek baar pahunchti hai. Wo kabhi aisi list nahi bana sakti jo badhti na ho, kyunki har pick pichhle ke baad shuru hota hai. To koi team doosre kram me nahi aati.

Kram sahi kyun hai? Loop `p` ko badhte kram me try karta hai, aur vaade ke hisaab se `p` wali call wo saari teams print karti hai jo `p` ke saath aage badhti hain, loop ke aage jaane se pehle. To lines is jagah ke number ke hisaab se blocks me aati hain, chhota pehle: yahi dictionary order hai.

Prune surakshit kyun hai? Agar `p > n − need + 1`, to `p` ke baad `need − 1` se kam players aate hain, to wahan se koi team poori nahi ho sakti. Un calls ko kaatne se kuch nahi khota. Aur ye bilkul theek hai: `p = n − need + 1` par `p` ke baad ke players theek kaafi hain, to us `p` ko try karna hi hoga.

Chhoti calls par bharosa kyun karein? Har call me uske caller se ek khaali jagah kam hai. `k` levels ke baad hum base case par pahunchte hain, jo pakka sahi hai. Ye `need` par induction hai.

#### Doosre sample par vaade ki jaanch

Chalo kisi call ko neeche tak follow kiye bina `n = 5, k = 3` par vaada jaanchte hain. Sabse upar wali call `p = 1, 2, 3` try karti hai. Call `f(2, [1])` se vaada hai ki wo players 2 se 5 me se 2 ki har team de, har ek 1 ke baad: ye `1 2 3`, `1 2 4`, `1 2 5`, `1 3 4`, `1 3 5`, `1 4 5` hain, chhah lines. Call `f(3, [2])` se vaada hai players 3 se 5 me se 2 ki har team, 2 ke baad: teen lines. Call `f(4, [3])` se vaada hai ek team `3 4 5`. Upar wali call teeno blocks ek ke baad ek print karti hai aur 6 + 3 + 1 = 10 lautati hai. Ye theek expected output hai, aur hume har bachche par sirf ek baar bharosa karna pada.

#### Doosre sample ka recursion tree

Har node `cur` dikhata hai. Gehraai `d` par node apne start se `n − need + 1` tak `p` try karta hai.

```text
                                  []  (p from 1 to 3)
              1 /                     2 |                   \ 3
            [1]  (p 2..4)              [2]  (p 3..4)          [3]  (p 4..4)
        2 /     3 |    \ 4          3 /      \ 4                | 4
    [1 2]      [1 3]   [1 4]     [2 3]      [2 4]            [3 4]
   3 / 4 | \5  4 / \5    | 5    4 / \ 5       | 5              | 5
 123 124 125  134 135   145    234 235      245              345
```

10 leaves ko **left se right** padho, to wo output ki 10 lines hain. Prune ko kaam karte dekho. Root kabhi 4 ya 5 try nahi karta: 4 se shuru hone wali team ko uske baad do players chahiye. Node `[1 4]` sirf 5 try karta hai. Prune ke saath har call kam se kam ek team tak le jaati hai; koi dead end nahi.

#### Stack frames, step by step

Ye pehla sample hai, `n = 3, k = 2`, jaisa call stack use dekhta hai.

```text
f(start=1, cur=[])          need = 2, p goes 1..2; p = 1: push, cur=[1]
  f(start=2, cur=[1])         need = 1, p goes 2..3; p = 2: push, cur=[1, 2]
    f(start=3, cur=[1, 2])      leaf: write "1 2", returns 1
  f(cur=[1])                  ways = 1; pop; p = 3: push, cur=[1, 3]
    f(start=4, cur=[1, 3])      leaf: write "1 3", returns 1
  f(cur=[1])                  ways = 2; pop; loop ends, returns 2
f(cur=[])                   ways = 2; pop; p = 2: push, cur=[2]
  f(start=3, cur=[2])         need = 1, p goes 3..3; p = 3: push, cur=[2, 3]
    f(start=4, cur=[2, 3])      leaf: write "2 3", returns 1
  f(cur=[2])                  ways = 1; pop; returns 1
f(cur=[])                   ways = 3; pop; loop ends (3 would leave no one), returns 3
```

Aakhri line `3` print karti hai. Stack zyada se zyada `k + 1 = 3` frames gehra hai. Har push ka usi frame me ek pop hai, to aakhir me `cur` phir khaali hai.

> **Note:** `start` **by value** pass hota hai, to har call ka apna hai. `cur` **shared** hai, to hum haath se pop karte hain. Java aur C references me `cur` ek fixed array hai ek `size` ke saath: usi jagah ka agla pick bas `cur[size]` ko overwrite karta hai, to pop ki zaroorat nahi.

#### Ek galat mod jo dekhne laayak hai

Pehli galti hai pichhli samasya ka seating-order code copy karna: `p` ko har baar 1 se chalao aur `cur` me pehle se maujood players chhodo. Ye **orders** list karta hai. Pehle sample ke liye ye `1 2`, `1 3`, `2 1`, `2 3`, `3 1`, `3 2` aur ginti 6 print karta hai, har team `2! = 2` baar. `n = 17, k = 9` ke liye ye 17 × 16 × ... × 9, lagbhag 9 billion lines print karne ki koshish karta aur kabhi khatam nahi hota. **Seekh: groups ke liye start index hi poori chaal hai. "Sirf pichhle pick se bada" har group ko ek baar, uske badhte roop me, laata hai.**

Doosri galti prune ki bound hai. Andaaze se `p <= n - need` likhna aasaan hai. Pehle sample par jaancho: upar `need = 2`, to `p` sirf 1 tak jaata hai; neeche `need = 1`, to `p` sirf 2 tak. Output hai `1 2` aur ginti 1. Teams `1 3` aur `2 3` kho jaati hain, kyunki wo bound ke bilkul kinaare wala player use karti hain. **Seekh: bound ko kinaare par test karo. `p = n − need + 1` par `p` ke baad theek `need − 1` players bachte hain, jo theek kaafi hai, to wo `p` loop me hona chahiye.**

Teesri galti ginti ke baare me hai. "Ginti to bas `C(n, k) = n! / (k! (n − k)!)` hai, nikaal leta hoon." Java me `int` ke saath, 13! = 6227020800 pehle hi `2^31 − 1 = 2147483647` se zyada hai. Factorial chupchaap wrap ho jaata hai, aur `n = 13, k = 6` ke liye program 1716 sahi lines ke neeche ek galat number print karta hai. `long` bhi 20! par ruk jaata hai. **Seekh: sabse surakshit ginti wo hai jo recursion ke paas pehle se hai: leaves ki ginti. Agar formula chahiye, to use aise product ki tarah nikaalo jo har step par divide ho, ya Pascal ke rule se, poore factorials se kabhi nahi.**

## Code likho

Agar examples aur plan ho gaye, to ye hissa aasaan hai. Likhne se pehle kuch sanity checks:

- Kya base case "`cur` me `k` players" hai? Haan.
- Kya pehli call `start = 1` use karti hai? Haan: players 1 se numbered hain.
- Kya agli call ko `p + 1` milta hai, `start + 1` nahi? Haan. `start + 1` ke saath, jab upar wali call 2 chunti hai, agli call phir 2 se shuru hoti aur `2 2` banati.
- Kya aakhri `p` `n − need + 1` ke barabar hai, aur `need` push se pehle gina gaya? Haan.
- Kya har push ka theek ek pop hai (ya Java aur C me ek overwrite)? Haan.
- Kya ginti leaves se li gayi hai? Haan.
- Kya output ek buffer me banakar ek baar print hota hai? Haan: 24311 lines tak.

[[code-tabs]]

Dekho ye hissa kitna chhota hai. Asli kaam sochne me tha.

## Jaancho aur seekho

Chalo pehle sample par code dekhte hain, `n = 3, k = 2`. Frames har pick dikhate hain, har poori team ka likha jaana, aur har call ka ye lautana ki uske picks se kitni teams shuru hoti hain.

[[visual:team-dry-run]]

### Time complexity kya hai?

Prune ke saath har call kam se kam ek team tak le jaati hai, aur har team `k + 1` calls ke ek raaste ke aakhir me hai. To zyada se zyada `(k + 1) · C(n, k)` calls hain. Ek leaf `k` numbers likhti hai. To time `O(C(n, k) · k)` hai, output ka size. Time complexity isse behtar nahi ho sakti, kyunki output khud `k` numbers ki `C(n, k)` lines hai.

Prune kitna bachata hai? Uske bina search `k` tak ki lambai ki har badhti list banati hai, wo bhi jo poori nahi ho sakti. `n = 17, k = 17` ke liye ye ek line print karne ke liye `2^17 = 131072` calls hain. Prune ke saath ye 18 calls hain, har level ki ek.

### Space complexity kya hai?

Stack me zyada se zyada `k + 1` frames hain, aur `cur` me zyada se zyada `k` numbers, to search `O(k)` leti hai. Ikattha output `O(C(n, k) · k)` hai.

### Dilchasp observations

- `C(n, k) = C(n, n − k)`: kaun khelega ye chunna wahi hai jo kaun baahar baithega ye chunna. `n = 17` ke saath `k = 8` aur `k = 9` ke output me ginti same hai, 24310.
- Blocks se Pascal ka rule milta hai: player 1 wali teams `C(n − 1, k − 1)` hain, uske bina wali `C(n − 1, k)`.
- Pehli team `1 2 ... k` hai aur aakhri team `n − k + 1 ... n`.
- Seating-order loop 0 se shuru hota hai aur `used` check karta hai; ye loop `start` se shuru hota hai aur ise `used` array ki zaroorat hi nahi, kyunki `start` se pehle ka har player pehle hi tay ho chuka hai.

### Aam galtiyan

- Start index nahi: teams ki jagah orders, `k!` guna zyada lines.
- Agli call ko `p + 1` ki jagah `start + 1` dena: ek player do baar chuna ja sakta hai.
- Prune ki bound ek kam: kinaare wali teams kho jaati hain.
- Ginti `int` me factorials se nikaalna: 13! se overflow.
- 24311 lines ke output me har line dheeme print se print karna.

### Hamare tests kaunse edge cases jaanchte hain

`n = k = 1`; `k = 1`; `k = n` (ek team); `k = n − 1`; `n = 12` (12! abhi bhi `int` me aata hai) aur `n = 13` (nahi aata); `n = 17` ke saath `k = 1`, `k = 8`, `k = 9` (sabse lamba output, lagbhag 528 KB) aur `k = 17`; aur 17 tak random `n` aur `k`.

### Interview follow-ups

- "Players ki skill values hain; sirf wo teams print karo jinki skills me zyada se zyada `D` ka fark ho." Skills sort karo aur prune karo jab naya pick pehle wale se pehle hi bahut door ho. Ye is chapter me `k-teams-with-skill-window` hai.
- "Sirf ginti." Pascal ka rule `C(n, k) = C(n − 1, k − 1) + C(n − 1, k)` use karo ya product `C(n, k) = C(n, k − 1) × (n − k + 1) / k`, jo har step par exact rehta hai.
- "Seedha `r`-vi team." 1 se shuru hone wali teams gino: `C(n − 1, k − 1)`. Agar `r` bada hai, unhe chhodo aur 2 try karo, aur aise hi aage.
- "Repeated values wali list se chuno, koi team repeat na ho." Sort karo aur `a[i] == a[i − 1]` ko chhodo jab `i > start`.
- "Wahi coin dobara chuna ja sakta hai." Tab agli call ko `p` milta hai, `p + 1` nahi. Ye `coin-combos-reusable` hai.

**Reflection: seating orders aur teams ek hi recursion use karte hain; badalta sirf ye hai ki loop kahan se shuru hota hai, aur wahi ek number (used array ke saath 0, ya `p + 1`) tay karta hai ki hum orders list kar rahe hain ya groups.**
