## Samasya

**`n, n - 1, ..., 1` aur phir `1, 2, ..., n` ek line me print karo, ek recursive function `downAndBack(n)` se, bina loop ke.**

```text
Input    Output
3        3 2 1 1 2 3
```

Tanvi step 3 se step 1 tak utarti hai, phir step 3 tak wapas chadhti hai. Step 1 do baar bola jaata hai: jab wo us par pahunchti hai aur jab use chhodti hai.

## Samasya samjho

Turant code par mat koodo. Agar pehle ek system se samasya samjhoge, to baad me galti kam hogi.

> **Note:** Interview me code likhne se pehle apne sawaal poochho. "Beech wala number ek baar print hoga ya do baar?" jaisa sawaal base case tay karta hai.

Chalo statement ko uske **key hisson** me todte hain:

- Hume **ek number** `n` milta hai.
- Pehle hum **neeche** ka raasta print karte hain: `n` se 1.
- Phir **wapas upar** ka raasta: 1 se `n`.
- Number 1 **lagaatar do baar** aata hai. Ye zaroori hai, aur zyaadatar galtiyan yahin hoti hain.
- Line me theek `2n` numbers, single spaces, aakhir me koi space nahi.

Koi logic likhne se pehle, chalo code ka dhaancha likh lete hain:

```cpp
void downAndBack(int n) {
    // base case: n == 0
    // recursive case: something before the call, the call on n - 1, something after it
}
```

Hume pata hai ki ek hi function ko line ke dono hisse banane hain. Call stack madad karega: wo neeche jaata hai aur phir wapas aata hai.

### Input ke baare me sawaal

- Kya `n` 0 ho sakta hai? **Nahi**. Kam se kam ek step hai.
- `n` kitna bada ho sakta hai? **5000.**
- Recursion kitni gehri hai? **`n + 1` frames**, zyada se zyada 5001. Ye hamari har bhasha me surakshit hai.

> **Note:** Output gehraai se do guna lamba hai. Gehraai ek saath intezaar karte frames ginti hai, ye nahi ki hum kitne numbers print karte hain.

### Output ke baare me sawaal

- Ek line, `2n` numbers.
- `n = 1` ke liye line `1 1` hai, kabhi sirf `1` nahi.

Ab input aur output samajh aa gaye. Chalo hal dhoondhte hain.

## Hal tak pahuncho

Pehle kuch examples dekhte hain.

```text
1   ->  1 1
```

**Kyun ye example?** Ye sabse chhota input hai, aur turant jaal dikhata hai: akela step do baar bola jaata hai.

```text
2   ->  2 1 1 2
```

**Kyun ye example?** Ye pehla input hai jisme asli "neeche" aur asli "upar" hissa hai.

```text
3   ->  3 2 1 1 2 3
```

**Kyun ye example?** Ise upar wale ke saath rakho. 3 ki line hai `3`, phir 2 ki poori line, phir `3`. Yahi pattern hume chahiye.

Haath se chalane ke liye hum `n = 3` lenge. Ye chhota hai par isme teen frames hain.

Kuch observations:

- `n` ke jawab ke beech me `n - 1` ka jawab **chhupa** hai.
- To `downAndBack(n)` = `n`, phir `downAndBack(n - 1)`, phir `n`.
- Jab `n - 1` 0 ban jaata hai, beech ka hissa khaali hota hai.

### Brute force

Seedha idea do loops hain:

```python
for k in range(n, 0, -1):
    out.append(k)
for k in range(1, n + 1):
    out.append(k)
```

Ye sahi hai, aur asli code me aise hi likhoge. Par isme do loops aur do ranges lagti hain. Recursion ek hi function se ye kar deta hai, kyunki stack khud neeche jaata hai aur wapas aata hai.

### Optimal

Chalo **leap of faith** lagate hain. Maan lo `downAndBack(n - 1)` pehle se kaam karta hai: wo `n-1 ... 1 1 ... n-1` jodta hai. To `downAndBack(n)` ko bas uske pehle `n` aur uske baad `n` lagana hai:

```python
def down_and_back(n):
    if n == 0:
        return
    out.append(n)
    down_and_back(n - 1)
    out.append(n)
```

**Base case** `n == 0` hai: koi step nahi bacha, to kuch nahi jodte. **Recursive case** neeche jaate waqt `n` jodta hai, `n - 1` wali call par bharosa karta hai, aur wapas aate waqt `n` dobara jodta hai.

Chalo `n = 3` par haath se chalate hain, pehli call se shuru karke. Har frame ka apna `n` hai:

```text
frame            before the call   after the call
downAndBack(3)   adds 3            adds 3 (last)
downAndBack(2)   adds 2            adds 2
downAndBack(1)   adds 1            adds 1
downAndBack(0)   base case, adds nothing
```

- `downAndBack(3)` 3 jodta hai: line `3`. Wo `downAndBack(2)` bulata hai aur intezaar karta hai.
- `downAndBack(2)` 2 jodta hai: line `3 2`. Wo `downAndBack(1)` bulata hai.
- `downAndBack(1)` 1 jodta hai: line `3 2 1`. Wo `downAndBack(0)` bulata hai.
- `downAndBack(0)` base case hai. Turant return karta hai.
- `downAndBack(1)` apni call ke baad aage chalta hai aur 1 jodta hai: line `3 2 1 1`.
- `downAndBack(2)` 2 jodta hai, phir `downAndBack(3)` 3 jodta hai: line `3 2 1 1 2 3`.

> **Note:** Dono 1 **ek hi** frame, `downAndBack(1)`, se aate hain: ek uski call se pehle aur ek baad. Base case kuch nahi jodta; wo bas safar ko modta hai.

Ek galat raasta jo dekhna chahiye: `n == 1` par rukne ka mann karta hai, "kyunki step 1 sabse neeche hai":

```python
if n == 1:
    out.append(1)
    return
```

Ab step 1 ek baar 1 jodkar return karta hai, to 3 ki line `3 2 1 2 3` banti hai. **Seekh: base case wahan chuno jahan karne ko kuch na bache (`n == 0`), aur sabse chhote asli step ko normal recursive case sambhaalne do.**

## Code likho

Agar examples aur plan ho gaye, to ye hissa aasan hai. Likhne se pehle kuch sanity checks:

- Kya call se pehle **aur** baad dono jagah jodna hai? Haan.
- Kya base case kuch nahi jodta? Haan.
- Kya har call 0 ki taraf badhti hai? Haan, `n - 1`.
- Kya output theek `2n` numbers hai? 3 ke liye chhe gine. Haan.

[[code-tabs]]

Dekho ye hissa kitna chhota hai. Asli kaam pattern dekhne me tha.

## Jaancho aur seekho

Chalo pehle sample, `n = 3`, par code chalte dekhte hain: neeche jaate teen baar jodna, base case, aur wapas aate teen baar jodna.

[[visual:down-and-back-dry-run]]

### Time complexity kya hai?

Kul `n + 1` calls hain, har ek `O(1)` kaam karti hai, to time complexity `O(n)` hai. Kul `2n` numbers jude jaate hain.

### Space complexity kya hai?

Stack ek saath `n + 1` frames tak rakhta hai, to ye `O(n)` hai, aur output list `2n` numbers rakhti hai.

### Dilchasp observations

- Ek recursive function aaine jaisi tasveer deta hai: jo call se pehle chalta hai, wo call ke baad ulte kram me dikhta hai.
- Dono hisse unhi frames se aate hain. Har frame do baar "milta" hai: ek baar neeche jaate, ek baar wapas aate.
- Ye lesson wala "enter aur leave" dhaancha hai, shabdon ki jagah numbers ke saath.

### Aam galtiyan

- `n == 1` par base case jo 1 ek hi baar jode: beech wala 1 kho jaata hai.
- Call ke baad wala jodna bhool jaana: sirf neeche ka raasta print hota hai.
- Dono jodna call ke baad rakhna: line `1 1 2 2 3 3` ban jaati hai.
- Line ke aakhir me faltu space.

### Edge cases jo hamare tests jaanchte hain

`n = 1` (bas `1 1`), chhote odd aur even values, 10 par do digit ka badlav, aur `n = 5000`, jo 5001 frame ke stack se 10,000 numbers print karta hai.

### Interview follow-ups

- "Sirf wapas upar ka raasta print karo." Call se pehle wala jodna hata do.
- "Beech wala number sirf ek baar print karo." Number call se pehle jodo, aur call ke baad tabhi jab `n > 1` ho.

**Reflection naye idea ko purane se jodta hai: neeche aur upar jaane wale do loops wahi hain jo call stack hume muft me deta hai, kyunki har frame intezaar karta hai aur phir aage chalta hai.**
