## Samasya

**Student `s` se arrows `nxt` ke peeche chal kar chain ka `k`-va insaan dhoondho (shuruaat 1st hai). Us insaan ka room print karo, ya `none` agar chain pehle khatam ho jaaye.**

```text
Input                    Output
6 3                      309
101 204 117 309 222 150  none
4 0 1 2 3 0              101
5 4
6 2
3 2
```

5 se notice 5, 3, 1, 4, 2 jaata hai: 4th insaan student 4 hai, room 309 me. Student 6 kisi ko nahi batata, to koi 2nd insaan nahi. 3 se 2nd insaan student 1 hai, room 101 me.

## Samasya samjho

Turant code par mat koodo. Agar pehle ek system se samasya samjhoge, to baad me galti kam hogi.

> **Note:** Interview me code likhne se pehle apne sawaal poochho. Yahan do poochho: "`k` 0 se gina jaata hai ya 1 se?" aur "agar chain `k` se chhoti ho to?"

Chalo statement ko uske **key hisson** me todte hain:

- Shuruaat insaan **1** hai, insaan 0 nahi. To `k`-va insaan **`k - 1` moves** door hai.
- Har move `cur = nxt[cur]` hai, ek arrow ke peeche jaana.
- `0` **null** hai. Wahan pahunch kar na padhne ko koi insaan hai, na follow karne ko koi arrow.
- Jawab ek **room** (`val`) hai, student number nahi.
- Agar chain `k` logon se pehle khatam ho jaaye, to **`none`** print karo.

Koi logic likhne se pehle, chalo function ka dhaancha likh lete hain jise hum bharenge:

```cpp
int kthValue(int start, int k, const vector<int>& val, const vector<int>& nxt) {
    // move at most k - 1 times, stopping early at 0
    // if we stand on 0, return -1; else return val[cur]
}
```

Har line abhi nahi pata, par ye pata hai ki loop ke rukne ke do tareeke hain: kaafi moves, ya null.

### Input ke baare me sawaal

- Kya `k` 1 ho sakta hai? **Haan**, tab jawab shuruaat ka room hai.
- Kya `k` `n` se bada ho sakta hai? **Haan**, 10000 tak. Tab jawab pakka `none` hai.
- Kya dena hamesha ke liye loop kar sakta hai? **Nahi.**
- Kya do students ka ek hi room ho sakta hai? **Haan.**
- Kitna bada? **1000 tak students aur 1000 sawaal.**

### Output ke baare me sawaal

- Room numbers: **1 se 10^6**.
- Jab chain bahut chhoti ho: **`none`**, kabhi koi room nahi.

Ab input aur output samajh aa gaye. Chalo hal dhoondhte hain.

## Hal tak pahuncho

Pehle kuch examples dekhte hain.

```text
chain from 5: 5 -> 3 -> 1 -> 4 -> 2 -> null      k = 4   ->  room of 4 = 309
```

**Kyun ye example?** Ek aam case. Log gino, moves nahi: 5 1st hai, 3 2nd, 1 3rd, 4 4th. Yani 3 moves.

```text
chain from 6: 6 -> null                           k = 2   ->  none
```

**Kyun ye example?** Chain me sirf ek insaan hai. Doosre move ko null ka arrow follow karna padega. Yahin null check bhoolne wala code kachra print karta hai ya crash hota hai.

```text
chain from 2: 2 -> 3 -> null                      k = 10000   ->  none
```

**Kyun ye example?** `k` chain se bahut aage hai. Jo loop hamesha `k - 1` moves karta hai wo bekaar me 9999 moves karta hai, aur ant me null par khada hota hai.

Kuch observations:

- Loop ko **jo pehle ho** us par rukna hai: `k - 1` moves poore, ya `cur == 0`.
- Loop ke baad, `cur == 0` matlab "`k` se kam log". Koi aur `cur` jawab hai.
- Har sawaal zyada se zyada `min(k - 1, n)` steps chalta hai.

### Brute force

Sabse aasan sahi idea: har sawaal ke liye `s` se poori chain par chalo aur har room ek list me likho. Phir agar `k ≤ len(list)` to `list[k - 1]` print karo, warna `none`.

```python
chain = []
cur = s
while cur != 0:
    chain.append(val[cur])
    cur = nxt[cur]
print(chain[k - 1] if k <= len(chain) else "none")
```

Ye sahi hai, aur 1000 students ke saath kaafi tez hai. Par ye bina wajah `k`-ve insaan ke aage bhi chalta hai. Yahi hamara `brute.py` hai.

### Optimal

Sirf utna chalo jitna zaroori hai. `cur` aur ek counter `steps` rakho.

```python
def kth_value(start, k, val, nxt):
    cur = start
    steps = 0
    while steps < k - 1 and cur != 0:
        cur = nxt[cur]
        steps += 1
    return -1 if cur == 0 else val[cur]
```

Chalo pehle sample ke pehle sawaal, `s = 5`, `k = 4`, par shuru se haath se chalate hain:

```text
cur = 5   steps = 0   0 < 3 and 5 != 0, move
cur = 3   steps = 1   1 < 3 and 3 != 0, move
cur = 1   steps = 2   2 < 3 and 1 != 0, move
cur = 4   steps = 3   3 < 3 is false, stop
answer val[4] = 309
```

Aur doosra sawaal, `s = 6`, `k = 2`:

```text
cur = 6   steps = 0   0 < 1 and 6 != 0, move
cur = 0   steps = 1   stop
answer none
```

> **Note:** Asli pointers ke saath condition ke andar kram maayne rakhta hai. C++ me `while (steps < k - 1 && cur != nullptr)` surakshit hai kyunki loop body hi akeli jagah hai jahan `cur->next` padha jaata hai, aur wo tabhi chalti hai jab `cur` null nahi hai.

Ek galat raasta jo dekhna chahiye: "`k - 1` moves karo, phir jaancho". Asli pointers ke saath, `nullptr` par `cur = cur->next` C++ me crash hota hai aur Java me `NullPointerException` deta hai. Hamare arrays ke saath crash nahi hota: `nxt[0]` 0 hai, to `cur` 0 par hi rehta hai aur code `val[0] = 0` print karta hai, ek aisa room jo hai hi nahi. **Seekh: har move se pehle null jaancho, ant me ek baar nahi.**

Doosra galat raasta 0 se ginna hai: `k - 1` ki jagah `k` moves karna. Tab har jawab sahi insaan ke baad wala insaan hota hai. **Seekh: jab shuruaat 1st gini jaaye, to `k`-va `k - 1` arrows door hai.**

## Code likho

Agar examples aur plan ho gaye, to ye hissa aasan hai. Likhne se pehle kuch sanity checks:

- Kya `k = 1` zero moves karta hai aur shuruaat ka room lautata hai? Haan.
- Kya loop `nxt[cur]` dobara padhne se pehle `cur == 0` par rukta hai? Haan.
- Kya `-1` `none` ki tarah print hota hai? Haan.
- Kya room kabhi `-1` nahi hota? Haan, rooms kam se kam 1 hain, to `-1` ek surakshit signal hai.

[[code-tabs]]

Dekho ye hissa kitna chhota hai. Asli kaam sochne me tha.

## Jaancho aur seekho

Chalo pehle sample par code ko kadam-kadam chalte dekhte hain: har move ek arrow follow karta hai, aur loop ya to `k`-ve insaan par rukta hai ya null par.

[[visual:relay-dry-run]]

### Time complexity kya hai?

Har sawaal zyada se zyada `min(k - 1, n)` moves karta hai, to sabse bure case me Time complexity `O(q · n)` hai, yahan zyada se zyada lagbhag 10^6 moves.

### Space complexity kya hai?

Arrays ke liye `O(n)`. Har sawaal ko sirf `cur` aur `steps` chahiye.

### Dilchasp observations

- Loop ke **do darwaze** hain, aur uske baad poochhna padta hai ki kaun sa hua. Yahan `cur == 0` batata hai.
- Index 0 ko null rakhne se bug chupchaap ho jaata hai: crash ki jagah 0 print karta hai. Chupchaap bugs zyada bure hain; isiliye tests ko ise jaanchna chahiye.
- Asli linked list ke liye, "`k`-va node" yahi loop hai `cur = cur->next` ke saath.

### Aam galtiyan

- Null check nahi: ant se gir jaana.
- `k - 1` ki jagah `k` moves: ek se chook.
- `nxt[cur] == 0` jaanch kar aakhri insaan par rukna: `none` ki jagah aakhri room print hota hai.
- Room ki jagah student number print karna.

### Edge cases jo hamare tests jaanchte hain

`k = 1`, chain ki lambai ke barabar `k`, usse ek zyada, `k = 10000`, saare 1000 students se guzarti chain, kisi ko na batane wale students, share kiye rooms, aur milti hui chains.

### Interview follow-ups

- "**Ant** se `k`-va node dhoondho." Ek baar chal kar lambai `L` lo, phir shuru se `(L - k + 1)`-va lo; ya `k` door do pointers lo.
- "Ek lambi chain par 10^5 sawaalon ke jawab do." Chain ko ek baar array me rakho, phir har jawab ek index hai.

**Reflection: pointer walk ko har step par do sawaal chahiye: "kya main kaafi door aa gaya?" aur "kya yahan kuch hai?" Doosra bhool jao aur walk ant se gir jaata hai.**
