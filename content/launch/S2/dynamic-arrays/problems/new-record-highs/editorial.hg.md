## Samasya

**Koi din record din tab hai jab uske points har pichhle din ke points se strictly zyada hon; din 1 hamesha ginta hai. Ek function `recordDays(s)` likho jo record dinon ki nayi list lautaye, 1 se numbered.**

```text
Input                 Output
8                     4
3 5 5 2 9 1 9 10      1 2 5 8
```

Din 1 hamesha ginta hai. Din 2 (`5`) `3` ko harata hai. Din 3 sirf `5` ke barabar hai. Din 5 (`9`) `5` ko harata hai, din 7 sirf `9` ke barabar hai, aur din 8 (`10`) `9` ko harata hai.

## Samasya samjho

Turant code par mat koodo. Agar pehle ek system se samasya samjhoge, to baad me galti kam hogi.

> **Note:** Interview me code likhne se pehle apne sawaal poochho. Do sawaal is samasya ko tay karte hain: "Kya tie ginta hai?" aur "Kya score negative ho sakte hain?"

Chalo statement ko uske **key hisson** me todte hain:

- Hume `n` dinon ke points kram me milte hain.
- Record din **har pichhle din** ko harata hai, sirf kal wale ko nahi.
- **Strictly zyada.** Jo din ab tak ke best ke barabar ho, wo record nahi.
- **Din 1 hamesha ginta hai**, uske points kuch bhi hon.
- Hum **din numbers** lautate hain, 1 se gine hue, points nahi.

Koi logic likhne se pehle function ka dhaancha ye hai:

```cpp
vector<int> recordDays(const vector<long long>& s) {
    vector<int> days;
    // add each record day, numbered from 1
    return days;
}
```

Andar ka code abhi nahi pata, par ye pata hai ki andar kya jaata hai (saare points) aur bahar kya aata hai (ek nayi list, jitne records utni lambi).

### Points ke baare me sawaal

- Kya points negative ho sakte hain? **Haan.** Bura din `-6` de sakta hai.
- Kya points zero ho sakte hain? **Haan.**
- Kya do dinon ke points barabar ho sakte hain? **Haan**, aur tie record **nahi** hai.
- Kitne bade? **-10^9 aur 10^9 ke beech.** Hum unhe `long long` / `long` me rakhte hain.

### Jawab ke baare me sawaal

- Kya ye kabhi khaali hota hai? **Nahi.** Din 1 hamesha isme hai.
- Kitna lamba ho sakta hai? **`n` tak**, jab har din pichhle se behtar ho. Size pehle se nahi pata, isliye ye dynamic list hai.

> **Note:** "Din lautao, points nahi" ek key hissa hai jise underline karna chahiye. Box `i` din `i + 1` hai, isliye hum `i + 1` jodte hain.

## Hal tak pahuncho

Pehle kuch examples dekhte hain.

```text
3 5 5 2 9 1 9 10   ->   1 2 5 8
```

**Kyun ye example?** Isme record ke saath do ties (din 3 aur 7) aur do girawat hain, to ye strict `>` jaanchta hai aur dikhata hai ki girawat kuch reset nahi karti.

```text
-4 -6 -2 -2 -1   ->   1 3 5
```

**Kyun ye example?** Har score negative hai. Din 1 phir bhi ginna chahiye, aur baad ke records jaise `-2` aur `-1` bhi milne chahiye.

```text
9 1 9 1 10   ->   1 5
```

**Kyun ye example?** Din 3 kal ko harata hai (`9 > 1`) par din 1 ko nahi. Ye "kal se behtar" ko "har pichhle din se behtar" se alag karta hai.

Haath se chalane ke liye hum pehla example lenge.

Kuch observations:

- Din `i` har pichhle din ko harata hai ya nahi, ye jaanne ke liye hume sirf **ek number** chahiye: ab tak ka sabse bada score. Ise `best` kaho.
- `best` sirf record din par badalta hai.
- To record din theek wahi hain jahan `best` badhta hai.

### Brute force

Seedha idea: har din ke liye har pichhla din dekho.

```python
days = []
for i in range(n):
    beats_all = True
    for j in range(i):
        if s[j] >= s[i]:
            beats_all = False
            break
    if beats_all:
        days.append(i + 1)
```

Ye sahi hai, aur din 1 ke liye andar wala loop khaali hai, to din 1 apne aap ginta hai. Par 50,000 dinon ki badhti line par ye ek arab se zyada tulna karta hai.

### Optimal

Chalo chalte-chalte `best` rakhte hain. Ye ek **asli score**, `s[0]`, se shuru hota hai, aur list din 1 se. `3 5 5 2 9 1 9 10` par haath se, index 0 se:

- `i = 0`: `best = 3`, days = `1`.
- `i = 1`: `5 > 3`. Record. `best = 5`, days = `1 2`.
- `i = 2`: `5 > 5`? Nahi, tie. `i = 3`: `2 > 5`? Nahi.
- `i = 4`: `9 > 5`. Record. `best = 9`, days = `1 2 5`.
- `i = 5`: `1 > 9`? Nahi. `i = 6`: `9 > 9`? Nahi.
- `i = 7`: `10 > 9`. Record. days = `1 2 5 8`.

```python
def record_days(s):
    best = s[0]
    days = [1]
    for i in range(1, len(s)):
        if s[i] <= best:
            continue
        best = s[i]
        days.append(i + 1)
    return days
```

Ek galat raasta jo dekhna chahiye: `best = 0` se shuru karo aur din 1 se loop chalao. Pehle sample par ye chal jaata hai, kyunki wahan scores positive hain. `-4 -6 -2 -2 -1` par koi score 0 se upar nahi, isliye list **khaali** wapas aati hai. **Seekh: running maximum ko data ki ek asli value se shuru karo, kabhi 0 se nahi.**

> **Note:** Doosri fisalan `>=` hai. Tab pehle sample ka din 3 (`5` phir se) aur din 7 (`9` phir se) list me aa jaate hain. Statement me "strictly" shabd padho aur code me use `>` banao.

Java me `s.get(i) <= best` ek `Long` ko `long` se milata hai, isliye Java use unbox karke numbers milata hai. Do `Long` objects ko `==` se milana references milata; `best` ko seedha `long` rakho.

## Code likho

Agar examples aur plan ho gaye, to ye hissa aasan hai. Kuch sanity checks:

- Kya `best` `s[0]` se, aur list din 1 se shuru hoti hai? Haan.
- Kya test strict hai, `s[i] > best`? Haan (jab `s[i] <= best` ho to hum skip karte hain).
- Kya hum `i + 1`, yaani din number, jodte hain aur `best` badalte hain? Haan, dono.

[[code-tabs]]

Dekho ye hissa kitna chhota hai. Asli kaam sochne me tha.

## Jaancho aur seekho

Chalo pehle sample par code ko dekhte hain: `best`, har din ka test, aur record dinon ki list.

[[visual:record-days-dry-run]]

### Time complexity kya hai?

Har din ek tulna, isliye Time complexity `O(n)` hai.

### Space complexity kya hai?

Sabse bure case me (har din record) jawab ke liye `O(n)`, aur uske alawa `O(1)`.

### Dilchasp observations

- Record dinon par `best` ki values hamesha badhti hain: record list ek chadhti seedhi hai.
- Girawat (jaise din 4) kuch nahi badalti. Sirf naya maximum maayne rakhta hai.
- Ye pichhle chapters ka running maximum hai, bas ek line zyada: jahan badha wahan likh lo.

### Aam galtiyan

- `>` ki jagah `>=`.
- Shuru me `best = 0`.
- `best` ki jagah kal wale din se milana.
- `i + 1` ki jagah `i` jodna.

### Hamare tests kaunse edge cases jaanchte hain

Ek din, saare barabar din, girti aur badhti lines, saare negative scores, negatives ke baad zero, record ke saath ties, extreme values ±10^9, aur 50,000 din.

### Interview follow-ups

- "Kya har record din ka record score bhi print kar sakte ho?" Usi waqt `best` ko ek doosri list me push karo.
- "Record lows ka kya?" Ek running minimum rakho aur `s[i] < low` jaancho.

**Reflection naye idea ko purane se jodta hai: record dinon ki list ek running maximum hai jo har badlaav par likh leta hai.**
