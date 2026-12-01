## Samasya

**Har `n` ke liye ghantiyon ke number `n, n - 1, ..., 2, 1, 2, ..., n - 1, n` ek line me print karo: 1 tak neeche aur wapas upar, aur beech ka 1 sirf ek baar.**

```text
Input          Output
2              3 2 1 2 3
3              1
1
```

`n = 3` ke liye pandit ji neeche jaate hue 3, 2, 1 bajaate hain aur wapas aate hue 2, 3. `n = 1` ke liye sirf ghanti 1 hai.

## Samasya samjho

Turant code par mat koodo. Agar pehle ek system se samasya samjhoge, to baad me galti kam hogi. Ye chapter har problem par Polya ke chaar kadam maangta hai: samjho, plan, code, jaancho. Ye pehla kadam hai.

> **Note:** Ye revision ka problem hai, isliye statement auzaar ka naam nahi batata. "Line me neeche, mudo, wapas upar" wale shabd hi ishaara hain. Unhe dheere padho aur poochho ki kaunsa purana pattern isi shakal ka hai.

Chalo statement ko uske **key hisson** me todte hain:

- Hume `n` ki `t` **alag** values milti hain. Har ek ko **apni line** milti hai.
- Neeche jaate hue hum `n` se 1 tak print karte hain. Upar aate hue 2 se `n` tak.
- **Ghanti 1 ek baar bajti hai.** Yahi ek detail hai jisme galti aasaan hai.
- Line ke numbers **single spaces** se alag hain, aur aakhri number ke baad kuch nahi.

Poora program hum khud likhte hain, isliye pehle uska dhaancha likh lete hain:

```cpp
int main() {
    // read t
    // for each test: read n
    //     build the line: n down to 1, then 2 up to n
    //     print the line
    return 0;
}
```

### Input ke baare me sawaal

- Kitne tests? **100 tak.**
- `n` kitna bada? **1 se 5000 tak.** Saare `n` ka jod zyada se zyada `5·10^4` hai.
- Kya `n` 1 ho sakta hai? **Haan**, aur tab line bas `1` hai.

### Output ke baare me sawaal

- Ek line kitni lambi hai? **`2n - 1` numbers**: neeche jaate `n` aur wapas aate `n - 1`.
- Kya line hamesha hoti hai? **Haan**, `n = 1` ke liye bhi.

> **Note:** "Ek line me kitne numbers hain?" ek sasta sanity check hai. Agar `n = 3` ke output me 6 numbers hain, to tumhe pata chal gaya ki beech wala do baar aa gaya.

## Hal tak pahuncho

Ye Polya ka doosra kadam hai: plan. Pehle kuch examples dekhte hain.

```text
n = 3  ->  3 2 1 2 3
```

**Kyun ye example?** Ye sabse chhota case hai jisme asli "neeche aur upar" hai, aur ye dikhata hai ki 1 ek hi baar aata hai.

```text
n = 1  ->  1
```

**Kyun ye example?** Yahan koi chalna hi nahi hai. Jo plan "neeche jaate n, upar aate n" print kare, wo yahan `1 1` print karega.

```text
n = 2  ->  2 1 2
```

**Kyun ye example?** Beech me 1 hai aur dono sire 2 hain. Ye edge case ke theek baad wala case jaanchta hai.

Kuch observations:

- Line ek **aaina** hai: dono taraf se same padhi jaati hai.
- `n` ka pattern hai `n`, phir **`n - 1` ka poora pattern**, phir dobara `n`. `n = 3` ke liye: `3`, phir `2 1 2`, phir `3`.
- Ye `n = 1` tak chalta hai, jahan pattern bas `1` hai.

### Brute force

Sabse seedha plan do loops hain: ek `n` se 1 tak neeche, aur ek 2 se `n` tak upar.

```python
bells = []
for k in range(n, 0, -1):
    bells.append(k)
for k in range(2, n + 1):
    bells.append(k)
```

Ye sahi hai aur tez bhi. Doosra loop 2 se shuru hota hai, 1 se nahi, aur yahi ek number is problem ki poori mushkil hai.

### Optimal

Doosra observation kehta hai ki pattern ke andar uski ek chhoti copy hai. Ye recursion chapter ka auzaar hai: **ek function jo apni call se pehle aur baad me print karta hai**. Call se pehle jo likha jaata hai wo neeche jaate hue aata hai, aur call ke baad jo likha jaata hai wo wapas aate hue, ulte kram me.

```python
def ring(k, line):
    if k == 1:
        line.append(1)
        return
    line.append(k)
    ring(k - 1, line)
    line.append(k)
```

**Base case** `k == 1` hai: 1 ek baar likho aur ruko. Baaki har call `k` likhti hai, poore chhote raaste ke liye `ring(k - 1)` par bharosa karti hai, aur phir se `k` likhti hai.

Chalo `n = 3` ke liye ise haath se chalate hain, pehli call se shuru karke:

- `ring(3)`: `k` 1 nahi hai. 3 likho. Line `3` hai. `ring(2)` bulao.
- `ring(2)`: 2 likho. Line `3 2` hai. `ring(1)` bulao.
- `ring(1)`: base case. 1 likho. Line `3 2 1` hai. Return.
- Wapas `ring(2)` me: 2 likho. Line `3 2 1 2` hai. Return.
- Wapas `ring(3)` me: 3 likho. Line `3 2 1 2 3` hai. Ho gaya.

Ek galat raasta dekhne laayak hai: recursion chapter me seedhiyon wale raaste ka base case `k == 0` par tha, jahan kuch nahi likha jaata. Agar wahi yahan copy karein, to `ring(1)` 1 likhta hai, `ring(0)` bulata hai, aur 1 phir se likhta hai, to `n = 3` par `3 2 1 1 2 3` print hota hai. **Seekh: base case tay karta hai ki beech me kya hoga. Use statement se likho, yaad se nahi.**

Gehraai zyada se zyada 5000 calls hai, jo surakshit hai. Python me phir bhi hum `sys.setrecursionlimit(20000)` se limit badhaate hain, kyunki default lagbhag 1000 hai.

## Code likho

Ye teesra kadam hai: code. Agar examples aur plan ho gaye, to ye hissa aasan hai. Likhne se pehle kuch sanity checks:

- Kya base case `k == 1` hai, aur kya wo theek ek number likhta hai? Haan.
- Kya har test ko **nayi, khaali** line milti hai? Haan, taaki koi test pichhle test ki ghantiyan saath na laaye.
- Kya spaces sirf numbers ke **beech** hain? Haan: C++ aur Java me neeche wala kadam `k` aur ek space likhta hai, upar wala kadam ek space aur `k`.
- Kya poora output pehle banta hai aur ek baar print hota hai? Haan.

[[code-tabs]]

Dekho ye hissa kitna chhota hai. Asli kaam sochne me tha.

## Jaancho aur seekho

Ye chautha kadam hai: jaancho. Chalo pehle sample par code ko call-dar-call dekhte hain.

[[visual:temple-bell-dry-run]]

### Time complexity kya hai?

Har call zyada se zyada do numbers likhti hai aur ek call karti hai, isliye ek test `O(n)` leta hai. Saare tests par Time complexity `O(sum of n)` hai.

### Space complexity kya hai?

Line ke liye `O(n)` aur call stack ke liye `O(n)`, jo zyada se zyada 5000 frames gehra hai.

### Dilchasp observations

- Call se **pehle** ka kaam `n, n - 1, ..., 2` kram me hota hai. Call ke **baad** ka kaam ulta, `2, ..., n`. Stack kram ko muft me ulat deta hai.
- Do loops wala brute force aur recursion ek hi cheez print karte hain. Recursion bas aaine wale idea ko saaf shabdon me kehta hai.

### Aam galtiyan

- Base case `k == 0` par, to 1 do baar print hota hai.
- Sirf call se pehle print karna, to wapas aane wala raasta gaayab.
- Har test ke liye ek hi line dobara use karna, to baad ki lines pichhli ghantiyan dohraati hain.
- Aakhri number ke baad space. Line aise banao ki spaces sirf numbers ke beech jaayein.

> **Note:** Inme se har ek tumhari mistake diary ki achhi line hai: ek line ki kya galat hua, aur ek line ki agli baar kaise jaanchoge.

### Hamare tests kin edge cases ko jaanchte hain

`n = 1`, `n = 2`, sabse bada `n = 5000`, mile-jule size wale kai tests, bade tests ke beech `n = 1` wale tests, aur aise inputs jahan `n` ka jod apni limit par hai.

### Interview follow-ups

- "Pattern bina recursion ke print karo." Do loops, jaise brute force me.
- "Mudte waqt ghanti 1 do baar bajao." Base case ko `k == 0` par le jao.
- "Sirf har doosri ghanti print karo." Ek step size bhejo aur `ring(k - 2)` bulao.

**Reflection naye idea ko purane se jodta hai: call se pehle aur baad me print karna recursion chapter ka seedhiyon wala raasta hai, aur yahan base case ek kadam khisakta hai taaki beech ki ghanti ek baar baje.**
