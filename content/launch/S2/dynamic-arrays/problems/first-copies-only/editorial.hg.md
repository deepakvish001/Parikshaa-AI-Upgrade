## Samasya

**Token numbers wali slips ek box se kram me nikalti hain. Kuch tokens repeat hote hain. Ek function `firstCopies(v)` likho jo har token ki pehli copy ki nayi list, slips ke kram me, lautaye.**

```text
Input                Output
8                    4
4 9 4 1 9 9 2 4      4 9 1 2
```

`4`, `9`, `1` aur `2` ki pehli slips isi kram me aati hain. Baad wale `4` aur `9` repeat hain, isliye hata diye jaate hain.

## Samasya samjho

Turant code par mat koodo. Agar pehle ek system se samasya samjhoge, to baad me galti kam hogi.

> **Note:** Interview me code likhne se pehle apne sawaal poochho. Yahan sabse kaam ka sawaal values ki range ka hai, kyunki wahi tay karta hai ki tumhara helper array kitna bada ho.

Chalo statement ko uske **key hisson** me todte hain:

- Hume slips ke kram me `n` tokens milte hain.
- Token ko hum **pehli baar** dikhne par rakhte hain. Ye zaroori hai: pehli copy, aakhri nahi.
- Jawab **pehli slips ka kram** rakhta hai. Hum kuch sort nahi karte.
- Hum **nayi list lautate hain** aur uska size aur values print karte hain.

Koi logic likhne se pehle function ka dhaancha ye hai:

```cpp
vector<long long> firstCopies(const vector<long long>& v) {
    vector<long long> firsts;
    // add each token the first time it appears
    return firsts;
}
```

Andar ka code abhi nahi pata, par ye pata hai ki andar kya jaata hai (saari slips) aur bahar kya aata hai (ek nayi list, jitne alag tokens utni lambi).

### Slips ke baare me sawaal

- Kya box khaali ho sakta hai? **Nahi**, `n` kam se kam 1 hai.
- Kya token saath-saath repeat ho sakta hai, jaise `9 9`? **Haan.** Aur door-door bhi, jaise `4 9 4`.
- Token ki range kya hai? **1 se 10^6**, aur 10^6 khud bhi aa sakta hai.
- Kya token 0 ya negative ho sakta hai? **Nahi.**

> **Note:** "10^6 tak" ka matlab hai 10^6 allowed hai. Values `0..10^6` ke array ko `10^6 + 1` boxes chahiye. Ye chhota sa `+ 1` hi poori samasya ka jaal hai.

### Output ke baare me sawaal

- Jawab kitna lamba hai? **Pehle se nahi pata**: 1 se `n` ke beech. Isliye ye dynamic list hai.
- Kya jawab kabhi khaali hota hai? **Nahi**, pehli slip hamesha pehli copy hoti hai.

## Hal tak pahuncho

Pehle kuch examples dekhte hain.

```text
4 9 4 1 9 9 2 4   ->   4 9 1 2
```

**Kyun ye example?** Isme saath-saath repeats (`9 9`) aur door ke repeats (`4 ... 4`) dono hain, aur aakhri slip repeat hai. Ye itna chhota hai ki dimaag me rakh sako.

```text
1000000 1 1000000 1 1000000   ->   1000000 1
```

**Kyun ye example?** Isme sabse bada token hai. Jo bhi helper array ek box chhota hai, wo yahan toot jaata hai.

```text
5 4 3 2 1   ->   5 4 3 2 1
```

**Kyun ye example?** Koi token repeat nahi hota, isliye jawab input ki copy hai. Ye jaanchta hai ki hum galti se kuch hata to nahi rahe.

Haath se chalane ke liye hum pehla example lenge.

Kuch observations:

- Har slip ke liye hume sirf ek baat chahiye: **kya ye token pehle se jawab me hai?**
- Ek baar token jawab me aa gaya, to wahi rehta hai. Ye baat kabhi wapas nahi badalti.
- Tokens chhote numbers hain (10^6 tak), isliye token ek array ka **index** ban sakta hai.

### Brute force

Seedha idea: har slip ke liye ab tak ke jawab par chalo aur token dhoondho.

```python
firsts = []
for x in v:
    if x not in firsts:
        firsts.append(x)
```

Ye sahi hai. Par `x not in firsts` har baar poore jawab par chalta hai. 100,000 alag tokens ke saath ye lagbhag `n * n / 2`, yaani paanch arab kadam hain. Bahut dheema.

### Optimal

Chalo haan/na wali baat ek array me rakhte hain. `seen[x]` tab `true` hai jab token `x` pehle se jawab me ho. Tokens 10^6 tak jaate hain, isliye `seen` me `10^6 + 1` boxes hain, shuru me sab `false`.

`4 9 4 1 9 9 2 4` par haath se, index 0 se:

- `i = 0`, `x = 4`. `seen[4]` false hai: mark karo, 4 jodo. firsts = `4`.
- `i = 1`, `x = 9`. Naya: mark karo, jodo. firsts = `4 9`.
- `i = 2`, `x = 4`. `seen[4]` true hai: skip.
- `i = 3`, `x = 1`. Naya. firsts = `4 9 1`.
- `i = 4` aur `i = 5`, `x = 9`. Dono skip.
- `i = 6`, `x = 2`. Naya. firsts = `4 9 1 2`. `i = 7`, `x = 4`: skip.

```python
def first_copies(v):
    seen = [False] * (MAX_TOKEN + 1)
    firsts = []
    for i in range(len(v)):
        x = v[i]
        if seen[x]:
            continue
        seen[x] = True
        firsts.append(x)
    return firsts
```

Ek galat raasta jo dekhna chahiye: Java me `boolean[] seen = new boolean[1000000];`. Ye sahi lagta hai kyunki "tokens ek million tak jaate hain". Par boxes `0` se `999999` tak numbered hain. Doosra sample `seen[1000000]` maangta hai aur Java `ArrayIndexOutOfBoundsException` ke saath ruk jaata hai. C++ me `vector<bool>` ka `[]` jaanch nahi karta, isliye program bakwaas print kar sakta hai ya crash ho sakta hai. **Seekh: value se index hone wale array ko (sabse badi value + 1) boxes chahiye.**

Ek aur galat raasta hai peeche se chalna. Wo har token ki **aakhri** slip dhoondhta hai, to `4 9 4 1 9 9 2 4` se `1 9 2 4` milega. Statement pehli slip maangta hai, isliye hum aage se chalte hain.

## Code likho

Agar examples aur plan ho gaye, to ye hissa aasan hai. Kuch sanity checks:

- Kya `seen` me `MAX_TOKEN + 1` boxes hain? Haan.
- Kya hum aage badhne se **pehle** `seen[x]` mark karte hain, taaki agli copy skip ho? Haan.
- Kya hum index 0 se upar chalte hain? Haan, isliye pehli copy jeetti hai.

[[code-tabs]]

Dekho ye hissa kitna chhota hai. Asli kaam sochne me tha.

## Jaancho aur seekho

Chalo pehle sample par code ko dekhte hain: har slip, `seen` ka check, aur nayi list ka badhna.

[[visual:first-copies-dry-run]]

### Time complexity kya hai?

Har slip par ek array lookup aur zyada se zyada ek push lagta hai, isliye loop `O(n)` hai. `seen` array banane me ek baar lagbhag 10^6 aasan kadam lagte hain, isliye Time complexity `O(n + 10^6)` hai.

### Space complexity kya hai?

`seen` ke liye `O(10^6)` aur jawab ke liye `O(n)`. Ek million boxes ka `vector<bool>` ya `boolean[]` zyada se zyada lagbhag 1 MB hai, memory limit ke kaafi andar.

### Dilchasp observations

- Value index ban sakti hai. Isse "list me dhoondho" badalkar "ek box dekho" ban jaata hai.
- Jawab ki list aur `seen` array hamesha milte hain: `x` `firsts` me tabhi hai jab `seen[x]` true ho.
- Brute force aur optimal ek hi list dete hain; sirf check ki speed alag hai.

### Aam galtiyan

- Sirf `10^6` boxes wala `seen`.
- Peeche se chalkar aakhri copy rakhna.
- Sirf saath-saath wale repeats hatana, jo `4 9 4` ko chhod deta hai.
- `x` jodne ke baad `seen[x]` set karna bhool jaana.

### Hamare tests kaunse edge cases jaanchte hain

Saare tokens barabar, saare alag, sabse bada token 10^6 shuru me aur repeat hote hue, saath-saath aur door ke repeats, aur 100,000 slips.

### Interview follow-ups

- "Agar tokens 10^18 tak ho sakte to?" Tab array bahut bada hai; uski jagah ek hash set (`unordered_set`, `HashSet`) "seen?" ka jawab deta hai.
- "Kya har token ki aakhri copy, aakhri slips ke kram me, rakh sakte ho?" Peeche se chalo, phir jawab ulta karo.

**Reflection naye idea ko purane se jodta hai: `seen` array ek frequency array hai jise sirf zero ya non-zero se matlab hai.**
