## Samasya

**`a` se `b` tak har number `x` ke liye (1 ≤ a ≤ b ≤ 10^5, b − a ≤ 2000) hailstone game khelo: even number ko aadha karo, odd number ko 3 × x + 1 banao, jab tak wo 1 na ho. Sabse zyada steps wala number aur uska step count chhaapo. Tie par chhota number chhaapo.**

```text
Input:  5 10
Output: 9 19
```

`while-loop` chapter ne ek number ke steps gine the. Yahan hum ye poori range ke liye karte hain aur best rakhte hain. Yaani ye ek `for` loop ke andar `while` loop hai, saath me tie rule wala "ab tak ka best". Naya khatra step counter hai: wo ek number ka hai, poori range ka nahi.

## Samasya samjho

**Input.** 2 numbers `a` aur `b`, starter me pehle se padhe hue.

- Kya dono kinare shaamil hain? **Haan.** Range `5 10` me 6 numbers hain: 5, 6, 7, 8, 9 aur 10.
- 1 kitne steps leta hai? **0.** Wo pehle se 1 hai, isliye `while` loop kabhi nahi chalta.
- Kya raaste me number `b` se upar chadh sakta hai? **Haan, bahut zyada.** 27 9232 tak chadhta hai. 10^5 se neeche sabse ooncha point 1570824736 hai, jo 2^31 − 1 ke paas hai. Surakshit rehne ke liye hum `v` ko 64 bits me rakhte hain.
- Kitna kaam hai? Zyada se zyada 2001 numbers, har ek me zyada se zyada 350 steps. Ye 10^6 se kam steps hain, har language me fast.

**Output.** Ek line: jeetne wala number, ek space, aur uska step count.

> **Note:** Tie rule comparison tay karta hai. Bahar wala loop upar jaata hai, isliye best count tak pahunchne wala pehla number chhota hota hai. Use strict `>` se rakho, aur baad ke same count wale numbers uski jagah nahi le sakte.

## Hal tak pahuncho

Club numbers ko ek ek karke aazmaata. Har number ke liye wo ek kaagaz par game khelte, steps ginte, aur ab tak ke best se milate. Phir wo kaagaz phenk kar agle number ke liye naya kaagaz lete. Code me "naya kaagaz" hai bahar wale loop ke andar `v = x` aur `steps = 0` set karna.

**Udaharan 1:** `5 10` → `9 19`

Kyun ye example? Ye pehla sample hai. Steps hain 5, 8, 16, 3, 19 aur 6. Best 4 baar badalta hai: 5, 6, 7 aur phir 9 par. Ye dikhata hai ki "ab tak ka best" upar jaata hai aur kharab number par ruka rehta hai.

**Udaharan 2:** `12 15` → `14 17`

Kyun ye example? Ye doosra sample hai. 14 aur 15 dono 17 steps lete hain. `>` ke saath 14 rehta hai. `>=` ke saath 15 jagah le leta hai, aur jawab `15 17` ban jaata hai.

**Udaharan 3:** `1 1` → `1 0`

Kyun ye example? Ye sabse chhota input hai. Range me 1 number hai, aur wo 0 steps leta hai. `best_s` ko 0 se neeche, -1 par, shuru hona chahiye, warna number 1 kabhi best nahi ban sakta. `range(a, b)` jaisa likha loop yahan chalega hi nahi.

**Udaharan 4:** `26 27` → `27 111`

Kyun ye example? 26 10 steps leta hai, 27 111. Agar `steps` reset na ho, to counter 10 se aage chalta hai aur 27 121 dikhata hai. Jeetne wala kismat se sahi hai, par uska count galat hai.

| x | raasta (chhota) | steps | is x ke baad best |
|---|---|---|---|
| 5 | 5, 16, 8, 4, 2, 1 | 5 | 5, 5 |
| 6 | 6, 3, 10, 5, ... | 8 | 6, 8 |
| 7 | 7, 22, 11, 34, ... | 16 | 7, 16 |
| 8 | 8, 4, 2, 1 | 3 | 7, 16 |
| 9 | 9, 28, 14, 7, ... | 19 | 9, 19 |
| 10 | 10, 5, 16, ... | 6 | 9, 19 |

**Observations.**

- 6 ka raasta 5 me milta hai, aur 9 ka raasta 7 me. Raaste milte hain aur phir ek hi tarah 1 tak jaate hain.
- Bada number matlab zyada steps nahi: 8 sirf 3 leta hai.
- Kyunki har step `while` me `steps++` se gina jaata hai, count me shuruaati number shaamil nahi hai.

### Brute force

Har number ke liye uska poora raasta ek list me likho, 1 par khatam. Uske steps list ki lambai minus 1 hain. Saare (steps, number) pairs ek list me daalo, aur aise sort karo ki sabse zyada steps pehle aayein aur tie par chhota number pehle.

```text
pairs ← empty list
FOR x FROM a TO b:
    path ← [x]
    WHILE last of path ≠ 1:
        add the next hailstone number to path
    add (length of path - 1, x) to pairs
sort pairs: most steps first, then the smaller x
PRINT the x and the steps of the first pair
```

Ye sahi hai, par isme lists rakhni padti hain, jo course me baad me aati hain. Hum ise sirf asli code jaanchne ke liye use karte hain.

### Optimal

```text
best_x ← a
best_s ← -1
FOR x FROM a TO b:
    v ← x                 (64-bit, a fresh copy)
    steps ← 0             (a fresh counter)
    WHILE v ≠ 1:
        IF v is even: v ← v / 2
        ELSE: v ← 3 × v + 1
        steps ← steps + 1
    IF steps > best_s:
        best_x ← x
        best_s ← steps
PRINT best_x, best_s
```

**Ek galat mod: `int steps = 0;` ko `for` loop ke upar likhna.** Ye compile hota hai, aur pehla number sahi hai. Doosre number se har count pichhle saare counts bhi saath le chalta hai. Counts sirf badhte hain, isliye aakhri number lagbhag hamesha jeetta hai. Pehla sample `10 57` chhaapta hai.

> **Note:** Jo variable "is ek item ke liye" ginta hai, wo items ke loop ke andar declare aur 0 set hota hai. Ye wahi rule hai jo `T` cases chapter me ek test case ke total ka tha.

## Code likho

Submit karne se pehle ye jaancho:

- Kya bahar wala loop `b` ko shaamil karta hai (`x <= b`, ya Python me `range(a, b + 1)`)?
- Kya `v = x` aur `steps = 0` dono bahar wale loop ke andar hain?
- Kya `v` 64-bit hai (`long long`, `long`)?
- Kya update `steps > best_s` hai, `>=` nahi?
- Kya `best_s` -1 se shuru hota hai, taaki `1 1` `1 0` chhaape?
- Kya samples `9 19` aur `14 17` chhaapte hain?

[[code-tabs]]

## Jaancho aur seekho

Chalo pehle sample par code ka dry run karte hain.

[[visual:hailstone-dry-run]]

| x | steps | steps > best_s? | best_x, best_s |
|---|---|---|---|
| 5 | 5 | haan (5 > -1) | 5, 5 |
| 7 | 16 | haan (16 > 8) | 7, 16 |
| 8 | 3 | nahi | 7, 16 |
| 9 | 19 | haan (19 > 16) | 9, 19 |

**Time complexity (samay) kya hai?** O((b − a + 1) × S), jahan S range ka sabse lamba step count hai. Zyada se zyada 2001 numbers aur S zyada se zyada 350 ke saath ye 7 × 10^5 se kam steps hain. Space O(1) hai: `v`, `steps`, `best_x` aur `best_s`.

**Mazedaar observations.**

- Abhi tak kisi ne prove nahi kiya ki har number 1 tak pahunchta hai. Ise bahut bade numbers tak check kiya gaya hai, hamari range se bahut aage, aur tests uske kaafi andar rehte hain.
- 10^5 se neeche sabse lamba raasta 77031 ka hai, 350 steps ke saath.
- Range `100 110` me 3 numbers 113 steps par tie hain: 108, 109 aur 110. Tie rule 108 chunta hai.

**Aam galtiyan.**

- Step counter ko bahar wale loop ke upar declare karna.
- Update me `>=`, jo tie bade number ko de deta hai.
- Bahar wale loop ko `b - 1` par rokna.
- Copy `v` ki jagah khud `x` par game chalana. C, C++ aur Java me body ke andar loop variable badalna `for` loop ko tod deta hai.

> **Note:** Agar aapka code andar wale loop me koi number badalta hai, to copy par kaam karo. Bahar wale loop ko agle number par jaane ke liye original abhi bhi chahiye.

**Related problems.** `collatz-steps` ek akele number ke steps ginta hai, jo hamara andar wala loop hai. `biggest-and-where` ek best value aur wo kahan se aayi, rakhta hai. `halve-to-one` ek aur loop hai jo number ke 1 banne tak chalta hai.

**Interview follow-up.** Agar range 1 se 10^6 ho aur uski chaudai par koi limit na ho to? Tab har number ka game chalana dheema hai. Jo numbers aap hal kar chuke ho unke steps save kar sakte ho, aur raasta jaise hi shuruaat se neeche gire use rok kar save kiya count jod sakte ho. Isme list chahiye, jo aap jald padhoge.

**Har number ke liye: nayi copy `v = x`, naya `steps = 0`, 64-bit `v`, aur strict `>` taaki tie chhote number ke paas rahe.**
