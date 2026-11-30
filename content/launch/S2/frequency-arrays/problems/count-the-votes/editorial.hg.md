## Samasya

**`n` parchiyon par `1` se `m` tak ke candidate numbers likhe hain. Har candidate ko kitni parchiyan mili, ye candidate `1` se candidate `m` tak ek line me print karo. `countVotes(votes, m)` likho, jo ek count array lautata hai.**

```text
Input              Output
7 4                1 3 1 2
2 4 2 1 2 4 3
```

Candidate `2` teen parchiyon par hai, candidate `4` do par, aur candidates `1` aur `3` ek-ek par. Ye chaar numbers jod kar saat parchiyan banti hain.

## Samasya samjho

Turant code par mat koodo. Agar pehle ek system se samasya samjhoge, to baad me galti kam hogi.

> **Note:** Interview me sabse pehle **values ki range** ke baare me poochho. "Value kitni badi ho sakti hai?" yahi tay karta hai ki count array ban bhi sakta hai ya nahi.

Chalo statement ko uske **key hisson** me todte hain:

- Hume `n` **parchiyan** milti hain, aur har parchi par **ek candidate number** hai.
- Candidate numbers **`1` se `m`** tak hain, aur `m` zyada se zyada `1000` hai.
- Hum **`m` numbers** print karte hain, har candidate ka ek, **candidate ke kram me**, parchiyon ke kram me nahi.
- Jis candidate ki **koi parchi nahi, use bhi apni jagah `0`** milta hai. Ye zaroori hai: line me hamesha theek `m` numbers hote hain.

Koi logic likhne se pehle, chalo code ka dhaancha likh lete hain jise hum bharenge:

```cpp
vector<int> countVotes(const vector<int>& votes, int m) {
    // return cnt, where cnt[c] = number of slips that say c
}
```

Andar ka code abhi nahi pata. Par ye pata hai ki andar kya jaata hai (parchiyan aur `m`), aur bahar kya aata hai (har candidate ki ek ginti).

### Parchiyon ke baare me sawaal

- Kya zero parchiyan ho sakti hain? **Nahi**, `n ≥ 1`.
- Kya kisi parchi par `0` ya `m` se bada number ho sakta hai? **Nahi**, har parchi `1` aur `m` ke beech hai.
- Kya kai parchiyon par ek hi number ho sakta hai? **Haan**, poori baat yahi hai.
- Zyada se zyada kitni parchiyan? **`10^5`**.

### Output ke baare me sawaal

- Ek line, `m` numbers, single spaces.
- Kya koi ginti `0` ho sakti hai? **Haan**, aur use print karna hai.
- Kya ginti overflow ho sakti hai? **Nahi**, ginti zyada se zyada `n = 10^5` hai.

> **Note:** "Kya kisi candidate ko zero votes mil sakte hain?" chhota sawaal lagta hai, par ye output badal deta hai. Agar sirf dekhe hue candidates print karoge, to numbers galat jagah khisak jaayenge.

Ab input aur output samajh aa gaye. Chalo hal dhoondhte hain.

## Hal tak pahuncho

Pehle kuch examples dekhte hain.

```text
m = 3, slips 1 2 3   ->  1 1 1
```

**Kyun ye example?** Ye sabse aasan case hai: har candidate ko theek ek parchi milti hai, to hum output ka kram jaanch sakte hain.

```text
m = 6, slips 6 6 1 6 1   ->  2 0 0 0 0 3
```

**Kyun ye example?** Chaar candidates ko kuch nahi milta, aur aakhri candidate `m` jeetta hai. Ye zeros aur sabse bade candidate number ko ek saath jaanchta hai.

```text
m = 4, slips 2 4 2 1 2 4 3   ->  1 3 1 2
```

**Kyun ye example?** Ye random hai, har candidate ko kuch milta hai, aur parchiyan mili-juli hain, to parchiyon ka kram output ka kram nahi hai. Haath se chalane ke liye hum yahi lenge.

Kuch observations:

- Har parchi **theek ek** ginti badalti hai.
- Candidate `c` ka jawab sirf is par nirbhar hai ki kitni parchiyan `c` ke barabar hain.
- `m` zyada se zyada `1000` hai, isliye **har candidate ka ek box** sasta hai.

### Brute force

Sabse seedha idea: har candidate `c` ke liye `1` se `m` tak, saari parchiyan dekho aur `c` ke barabar wali gino.

```python
for c in range(1, m + 1):
    total = 0
    for v in votes:
        if v == c:
            total += 1
    print(total)
```

Ye sahi hai. Par ye har parchi `m` baar padhta hai. `10^5` parchiyan aur `1000` candidates matlab `10^8` tulna. Python time me khatam nahi karega.

### Optimal

Chalo ulta socho. Har candidate se saari parchiyan dekhne ko kehne ke bajaye, **har parchi ko uske candidate ke paas bhejo**. Har candidate number ka ek box rakho, sab `0` se shuru. Jis parchi par `v` likha hai, uske liye **`cnt[v]++`** karo. Count array ka poora idea yahi hai.

Kitne boxes? Candidate numbers `1` se `m` hain, aur candidate `c` box `c` me rehta hai. To box `m` maujood hona chahiye. **Boxes `0` se `m` tak, yaani `m + 1` boxes.** Box `0` kabhi use nahi hota, aur ye theek hai: ek box bekaar karke har index candidate number ke barabar reh jaata hai.

```python
def count_votes(votes, m):
    cnt = [0] * (m + 1)
    for i in range(len(votes)):
        v = votes[i]
        cnt[v] += 1
    return cnt
```

Chalo `2 4 2 1 2 4 3` par index 0 se haath se chalate hain, `cnt = [0, 0, 0, 0, 0]` ke saath:

- `i = 0`: `v = 2`, to `cnt[2]` `1` ho jaata hai.
- `i = 1`: `v = 4`, to `cnt[4]` `1` ho jaata hai.
- `i = 2`: `v = 2`, to `cnt[2]` `2` ho jaata hai.
- `i = 3`: `v = 1`, to `cnt[1]` `1` ho jaata hai.
- `i = 4`: `v = 2`, to `cnt[2]` `3` ho jaata hai.
- `i = 5`: `v = 4`, to `cnt[4]` `2` ho jaata hai.
- `i = 6`: `v = 3`, to `cnt[3]` `1` ho jaata hai.

Ab `cnt = [0, 1, 3, 1, 2]`. Boxes `1` se `4` print karne par `1 3 1 2` aata hai.

Ek galat raasta jo dekhna chahiye: bahut log `new int[m]` likhte hain kyunki "`m` candidates hain". Tab boxes `0` se `m - 1` tak hote hain, aur candidate `m` ki pehli parchi `cnt[m]++` aise box par karti hai jo hai hi nahi. Java `ArrayIndexOutOfBoundsException` dekar ruk jaata hai; C++ chupchaap us memory me likh deta hai jo uski nahi. **Seekh: count array ka size sabse badi value plus ek hai, values ki ginti nahi.**

## Code likho

Agar examples aur plan ho gaye, to ye hissa aasan hai. Likhne se pehle kuch sanity checks:

- Kya `cnt` me `m + 1` boxes hain, taaki `cnt[m]` sahi ho? Haan.
- Kya har box `0` se shuru hota hai? Haan: C++ me `vector<int>(m + 1, 0)`, Java me `new int[m + 1]`.
- Kya hum boxes `1` se `m` print karte hain, `0` se `m` nahi? Haan, harness yahi karta hai.
- Kya har parchi theek `1` jodti hai? Haan.

[[code-tabs]]

Dekho ye hissa kitna chhota hai. Asli kaam sochne me tha.

## Jaancho aur seekho

Chalo pehle sample par code ko chalte dekhte hain: har parchi, aur wo kis box me girti hai.

[[visual:count-votes-dry-run]]

### Time complexity kya hai?

Loop har parchi ek baar padhta hai aur ek `cnt[v]++` karta hai, to bharna `O(n)` hai. Print `m` boxes par chalta hai. Time complexity `O(n + m)` hai, jabki brute force ki `O(n · m)`.

### Space complexity kya hai?

Count array ke liye `O(m)` extra: zyada se zyada `1001` boxes.

### Dilchasp observations

- Brute force "kitni parchiyan `c` hain?" `m` baar poochhta hai. Count array saare `m` sawaalon ka jawab ek pass me deta hai.
- **Value hi index hai.** Ye sirf isliye chalta hai kyunki values chhote whole numbers hain.
- Boxes ko kram se chalne par candidates muft me kram se print ho jaate hain.

### Aam galtiyan

- `m + 1` ki jagah `m` boxes banana. Candidate `m` ka vote range ke bahar jaata hai.
- Box `0` se print karna. Line ke aage ek extra `0` aa jaata hai.
- Sirf votes wale candidates print karna. Zeros gayab ho jaate hain aur har number khisak jaata hai.

### Edge cases jo hamare tests jaanchte hain

Ek parchi aur ek candidate, har parchi candidate `m` ki, candidate `m` bina parchi ke, har candidate ki ek parchi, ek line me `999` zeros, aur `10^5` parchiyan.

### Interview follow-ups

- "Kaun jeeta?" Boxes `1` se `m` tak chalo aur sabse badi ginti rakho, agla problem yahi hai.
- "Agar candidate numbers `10^9` tak hote?" Count array bahut bada ho jaata; hash map sirf aane wale numbers gin leta hai.

**Reflection naye idea ko purane se jodta hai: count array wahi purana "counter me 1 jodo" hai, bas har value ka apna counter, aur value hi uska index.**
